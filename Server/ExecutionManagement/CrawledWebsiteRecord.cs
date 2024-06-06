using WebCrawler.Server.SiteManagement.Models;

namespace WebCrawler.Server.ExecutionManagement
{
    public class CrawledWebsiteRecord
    {
        public Uri? Url { get; set; }
        public DateTime? CrawlTime { get; set; }
        public string? Title { get; set; }
        public IEnumerable<Uri>? Links { get; set; }
        public WebsiteRecord? Origin { get; set; }
    }
}
