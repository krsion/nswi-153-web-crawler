using System.Text.RegularExpressions;

using WebCrawler.Server.ExecutionManagement;

namespace WebCrawler.Server.SiteManagement.Dtos
{
    public class WebsiteRecordDto
    {
        public int? Id { get; set; }
        public Uri? Url { get; set; }
        public string? BoundaryRegExp { get; set; }
        public int PeriodicityMinute { get; set; }
        public int PeriodicityHour { get; set; }
        public int PeriodicityDay { get; set; }
        public string? Label { get; set; }
        public bool IsActive { get; set; }
        public string[] Tags { get; set; } = Array.Empty<string>();
    }
}
