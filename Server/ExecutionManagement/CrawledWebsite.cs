using WebCrawler.Server.SiteManagement.Models;

namespace WebCrawler.Server.ExecutionManagement
{
    public class CrawledWebsite
    {
        public int Id { get; set; }
        public int OriginId { get; set; }
        public WebsiteRecord Origin { get; set; } = null!;
        public Uri? Url { get; set; }
        public string? Title { get; set; }
        public DateTime CrawlTime { get; set; }
        public ICollection<WebsiteLink> Links { get; } = new List<WebsiteLink>();
    }
}
