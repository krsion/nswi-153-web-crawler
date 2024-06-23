namespace WebCrawler
{
    public sealed class WebsiteLink

    {
        public int Id { get; set; }
        public int CrawledWebsiteId { get; set; }
        public CrawledWebsite CrawledWebsite { get; set; } = null!;
        public Uri? Destination { get; set; }
    }
}
