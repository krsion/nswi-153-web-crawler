using System.Runtime.InteropServices;
using System.Text.RegularExpressions;

using Microsoft.EntityFrameworkCore;

namespace WebCrawler
{
    public class Executor
    {
        // temporary method for debugging
        static void Log(string message)
        {
#pragma warning disable CA1305 // Specify IFormatProvider
            Console.WriteLine(DateTime.Now.ToString("HH:mm:ss") + " - Executor: " + message);
#pragma warning restore CA1305 // Specify IFormatProvider
        }

        static readonly HttpClient Http;
        static readonly Regex TitleRegex = new("<title>([^<>]*)</title>");
        static readonly Regex LinkRegex = new("<a[^>]*href=\"(.*?)\"[^>]*>");

        static Executor()
        {
            HttpClientHandler h = new HttpClientHandler();
            h.AllowAutoRedirect = false;
            Http = new HttpClient(h);
        }

        readonly DbContextOptions<SiteManagementDbContext> _options;
        volatile bool _terminate;

        public Executor(DbContextOptions<SiteManagementDbContext> options)
        {
            _options = options;
        }

        public SiteManagementDbContext CreateContext()
        {
            return new SiteManagementDbContext(_options);
        }

        public async void CleanUpUnfinishedExecutions()
        {
            using var context = CreateContext();
            foreach (var r in context.Executions.Where(e => e.Status == Execution.ExecutionStatus.InProgress))
            {
                context.Executions.Remove(r);
            }
            await context.SaveChangesAsync();
        }

        public async void Launch()
        {
            CleanUpUnfinishedExecutions();

            for (_terminate = false; !_terminate; await Task.Delay(3_000))
            {
                using var context = CreateContext();
                //using var tx = await context.Database.BeginTransactionAsync();

                // Commented out: optional debugging query
                // var toCrawl0 = context.WebsiteRecords
                var toCrawl = context.WebsiteRecords
                    .Include(record => record.Executions)
                    // .ToList();
                    // var toCrawl = toCrawl0
                    .Where(WebsiteRecord.NeedsCrawling)
                    .ToList(); // list conversion is important for multiple enumeration

                var executions = new Execution[toCrawl.Count];

                for (int i = 0; i < toCrawl.Count; i++)
                {
                    var record = toCrawl[i];
                    var startDate = DateTime.UtcNow;
                    var execution = new Execution
                    {
                        Website = record,
                        StartTime = startDate,
                        EndTime = default,
                        SitesCrawled = 0,
                        Status = Execution.ExecutionStatus.InProgress
                    };
                    record.LastExecutionStatus = Execution.ExecutionStatus.InProgress;
                    record.LastExecutionStartDate = startDate;
                    context.Entry(record).State = EntityState.Modified;
                    context.Executions.Add(execution);
                    executions[i] = execution;
                }

                await context.SaveChangesAsync();
                //await tx.CommitAsync();

                for (int i = 0; i < toCrawl.Count; i++)
                {
                    _ = ExecuteCrawl(toCrawl[i].Id, executions[i].Id);
                }
            }

            Log("Terminating...");
        }

        public void Terminate()
        {
            _terminate = true;
        }

        static string? GetTitle(string htmlContent)
        {
            var match = TitleRegex.Match(htmlContent);
            return match.Groups[1].Value;
        }

        static List<Uri> GetUrls(string htmlContent, Uri originalUrl)
        {
            List<Uri> urls = [];
            var match = LinkRegex.Match(htmlContent);
            while (match.Success)
            {
                var urlString = match.Groups[1].Value;
                if (Uri.IsWellFormedUriString(urlString, UriKind.Relative))
                {
                    var newUri = new Uri(originalUrl, urlString);
                    var procUri = new Uri(newUri.GetLeftPart(UriPartial.Path));
                    urls.Add(procUri);
                }
                else if (Uri.IsWellFormedUriString(urlString, UriKind.Absolute))
                {
                    urls.Add(new Uri(urlString));
                }
                match = match.NextMatch();
            }
            return urls;
        }

        static async Task<CrawledWebsite> CrawlWebsite(
            SiteManagementDbContext context, WebsiteRecord website, Uri url, HashSet<Uri> crawledSiteUrls, Queue<Uri> toCrawl)
        {
            using var response = await Http.GetAsync(url);
            var html = await response.Content.ReadAsStringAsync();
            var title = GetTitle(html);
            var links = GetUrls(html, url);

            Regex crawlRegex = WebsiteRecord.GetBoundaryRegex(website);
            foreach (var urlToCrawl in links.Where(u => crawlRegex.IsMatch(u.ToString()) && !crawledSiteUrls.Contains(u)))
            {
                crawledSiteUrls.Add(urlToCrawl);
                toCrawl.Enqueue(urlToCrawl);
            }

            var crawled = new CrawledWebsite
            {
                Url = url,
                CrawlTime = DateTime.UtcNow,
                Title = title,
                Origin = website
            };
            await context.CrawledWebsites.AddAsync(crawled);
            foreach (var l in links)
            {
                await context.WebsiteLinks.AddAsync(new WebsiteLink
                {
                    CrawledWebsite = crawled,
                    Destination = l,
                });
            }
            await context.SaveChangesAsync();
            return crawled;
        }

        async Task ExecuteCrawl(int websiteId, int executionId)
        {
            using var context = new SiteManagementDbContext(_options);
            var website = await context.WebsiteRecords.FindAsync(websiteId);
            var execution = await context.Executions.FindAsync(executionId);

            if (website == null || execution == null) { return; }
            Log("Crawling from " + website.Url);

            // delete previous data
            context.CrawledWebsites.Where(w => w.OriginId == websiteId).ExecuteDelete();

            var crawledSiteUrls = new HashSet<Uri>();
            var toCrawl = new Queue<Uri>();
            var sitesCrawled = 0;

            toCrawl.Enqueue(website.Url!);
            crawledSiteUrls.Add(website.Url!);

            while (toCrawl.Count > 0)
            {
                var cUrl = toCrawl.Dequeue();
                Log("- " + website.Url + " --> " + cUrl);
                await CrawlWebsite(context, website, cUrl, crawledSiteUrls, toCrawl);
                sitesCrawled++;
            }

            website.ManuallySchedulled = false;
            website.LastExecutionStatus = Execution.ExecutionStatus.Success;
            execution.SitesCrawled = sitesCrawled;
            execution.EndTime = DateTime.UtcNow;
            execution.Status = Execution.ExecutionStatus.Success;

            context.Entry(website).State = EntityState.Modified;
            context.Entry(execution).State = EntityState.Modified;

            try
            {
                await context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                // if the website and execution still exist, rethrow, otherwise
                // ignore it (we at worst wasted an execution on a deleted record)
                if (context.WebsiteRecords.Any(e => e.Id == website.Id) && context.Executions.Any(e => e.Id == executionId))
                {
                    throw;
                }
            }

            Log("Finished " + website.Url);
        }
    }
}
