namespace WebCrawler.Server.SiteManagement.Models
{
    public class Tag
    {
        public int Id { get; set; }
        public string? Name { get; set; }
        public IEnumerable<WebsiteRecord>? WebsiteRecords { get; set; }
    }
}