namespace WebCrawler.Server.SiteManagement.Models
{
    public class WebsiteRecord
    {
        public int Id { get; set; }
        public Uri? Url { get; set; }
        public string? BoundaryRegExp { get; set; }
        public int PeriodicityMinute { get; set; }
        public int PeriodicityHour { get; set; }
        public int PeriodicityDay { get; set; }
        public string? Label { get; set; }
        public IEnumerable<Tag>? Tags { get; set; }
    }
}
