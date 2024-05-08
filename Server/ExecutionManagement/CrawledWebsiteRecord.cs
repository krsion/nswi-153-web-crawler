namespace WebCrawler.Server.ExecutionManagement
{
    public class CrawledWebsiteRecord
    {
        public Uri Url { get; }
        public DateTime CrawlTime { get; }
        public string? Title { get; }
        public List<Uri> Links { get; }

        public CrawledWebsiteRecord(
            Uri url,
            DateTime crawlTime,
            string? title,
            List<Uri> links)
        {
            Url = url;
            CrawlTime = crawlTime;
            Title = title;
            Links = links;
        }
    }
}
