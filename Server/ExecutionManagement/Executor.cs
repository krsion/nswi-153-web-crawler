using WebCrawler.Server.SiteManagement.Models;
using System.Text.RegularExpressions;

namespace WebCrawler.Server.ExecutionManagement
{
    // TODO: handle possible race conditions
    public class Executor
    {
        volatile bool terminate;
        static readonly HttpClient httpClient = new HttpClient();
        static readonly Regex titleRegex = new Regex("<title>([^<>]*)</title>");
        static readonly Regex linkRegex = new Regex("<a[^>]*href=\"(.*)\"[^>]*>");

        public void Launch()
        {
            terminate = false;
            new Thread(() =>
            {
                while (!terminate)
                {

                    // TODO: get the website records from db or memory or something
                    foreach (WebsiteRecord website in new List<WebsiteRecord>()) {
                        if (!website.NeedsCrawling)
                        {
                            continue;
                        }
                        _ = ExecuteCrawl(website);
                    }
                    Thread.Sleep(10_000);
                }
            }).Start();
        }

        public void Terminate() => terminate = true;

        static string? GetTitle(string htmlContent)
        {
            var match = titleRegex.Match(htmlContent);
            return match.Captures.FirstOrDefault()?.Value;
        }

        static List<Uri> GetUrls(string htmlContent)
        {
            List<Uri> urls = new List<Uri>();
            var match = linkRegex.Match(htmlContent);
            while (match.Success)
            {
                var urlString = match.Captures.First().Value;
                urls.Add(new Uri(urlString));
                match = match.NextMatch();
            }
            return urls;
        }

        static async Task<CrawledWebsiteRecord> CrawlWebsite(WebsiteRecord website, Uri url, HashSet<Uri> crawledSiteUrls, Queue<Uri> toCrawl)
        {
            var html = await (await httpClient.GetAsync(website.Url)).Content.ReadAsStringAsync();
            var title = GetTitle(html);
            var urls = GetUrls(html);

            Regex crawlRegex = website.BoundaryAsRegex;
            foreach (var urlToCrawl in urls.Where(u => crawlRegex.IsMatch(u.ToString()) && !crawledSiteUrls.Contains(u)))
            {
                crawledSiteUrls.Add(urlToCrawl);
                toCrawl.Enqueue(urlToCrawl);
            }

            return new CrawledWebsiteRecord(
                url,
                DateTime.Now,
                title,
                urls
            );
        }

        static async Task ExecuteCrawl(WebsiteRecord website)
        {
            var startTime = DateTime.Now;
            var execution = new Execution(website, 0, startTime, default, Execution.ExecutionStatus.InProgress);
            website.Executions!.Add(execution);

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
            execution.Status = Execution.ExecutionStatus.Success;
        }
    }
}
