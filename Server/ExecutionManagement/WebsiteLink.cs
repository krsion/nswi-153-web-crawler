using WebCrawler.Server.SiteManagement.Models;

namespace WebCrawler.Server.ExecutionManagement
{
    public sealed class WebsiteLink

    {
        public int Id { get; set; }
        public int CrawledWebsiteId { get; set; }
        public CrawledWebsite CrawledWebsite { get; set; } = null!;
        public Uri? Destination { get; set; }
    }
}
