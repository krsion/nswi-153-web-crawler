using WebCrawler.Server.SiteManagement.Models;
using System.Text.RegularExpressions;
using Microsoft.EntityFrameworkCore;

namespace WebCrawler.Server.ExecutionManagement
{
    public class Executor
    {
        static readonly HttpClient HttpClient = new();
        static readonly Regex TitleRegex = new("<title>([^<>]*)</title>");
        static readonly Regex LinkRegex = new("<a[^>]*href=\"(.*)\"[^>]*>");

        readonly string? _connectionString;
        volatile bool _terminate;

        // TODO: DBContext is not thread safe ( https://learn.microsoft.com/en-us/ef/core/dbcontext-configuration/ )
        // and fits a single unit of work, so instead probably get a factory and create one context for each crawl
        public Executor(string? connectionString)
        {
            _connectionString = connectionString;
        }

        // TODO: make context local
        public async void Launch()
        {
            _terminate = false;

            while (!_terminate)
            {
                using var tx = await _context.Database.BeginTransactionAsync();

                var toCrawl = from record in _context.WebsiteRecords
                              where record.NeedsCrawling
                              select record;

                foreach (WebsiteRecord website in toCrawl)
                {
                    var startTime = DateTime.Now;
                    var execution = new ExecutionRecord(website, 0, startTime, default, ExecutionRecord.ExecutionStatus.InProgress);
                    website.Executions = website.Executions?.Prepend(execution) ?? [execution];
                    _context.Entry(website).State = EntityState.Modified;
                }

                await _context.SaveChangesAsync();
                await tx.CommitAsync();

                foreach (WebsiteRecord website in toCrawl)
                {
                    _ = ExecuteCrawl(website);
                }

                Thread.Sleep(1_000);
            }
        }

        public void Terminate()
        {
            _terminate = true;
        }

        static string? GetTitle(string htmlContent)
        {
            var match = TitleRegex.Match(htmlContent);
            return match.Captures.FirstOrDefault()?.Value;
        }

        static List<Uri> GetUrls(string htmlContent)
        {
            List<Uri> urls = [];
            var match = LinkRegex.Match(htmlContent);
            while (match.Success)
            {
                var urlString = match.Captures.First().Value;
                urls.Add(new Uri(urlString));
                match = match.NextMatch();
            }
            return urls;
        }

        static async Task<CrawledWebsiteRecord> CrawlWebsite(
            WebsiteRecord website, Uri url, HashSet<Uri> crawledSiteUrls, Queue<Uri> toCrawl)
        {
            var html = await (await HttpClient.GetAsync(website.Url)).Content.ReadAsStringAsync();
            var title = GetTitle(html);
            var urls = GetUrls(html);

            Regex crawlRegex = website.BoundaryAsRegex;
            foreach (var urlToCrawl in urls.Where(u => crawlRegex.IsMatch(u.ToString()) && !crawledSiteUrls.Contains(u)))
            {
                crawledSiteUrls.Add(urlToCrawl);
                toCrawl.Enqueue(urlToCrawl);
            }

            return new CrawledWebsiteRecord
            {
                Url = url,
                CrawlTime = DateTime.Now,
                Title = title,
                Links = urls,
                Origin = website
            };
        }

        async Task ExecuteCrawl(WebsiteRecord website)
        {
            var execution = website.LastExecution!;

            List<CrawledWebsiteRecord> crawledWebsites = new List<CrawledWebsiteRecord>();
            HashSet<Uri> crawledSiteUrls = new HashSet<Uri>();
            Queue<Uri> toCrawl = new Queue<Uri>();
            toCrawl.Enqueue(website.Url!);

            while (toCrawl.Count > 0)
            {
                var crawledRecord = await CrawlWebsite(website, toCrawl.Dequeue(), crawledSiteUrls, toCrawl);
                crawledWebsites.Add(crawledRecord);
            }

            website.CrawledWebsites = crawledWebsites;
            execution.SitesCrawled = crawledWebsites.Count;
            execution.EndTime = DateTime.Now;
            execution.Status = ExecutionRecord.ExecutionStatus.Success;

            _context.Entry(website).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                // if the record still exists, rethrow, otherwise ignore it
                // (we at worst wasted an execution on a deleted record)
                if (_context.WebsiteRecords.Any(e => e.Id == website.Id))
                {
                    throw;
                }
            }
        }
    }
}
