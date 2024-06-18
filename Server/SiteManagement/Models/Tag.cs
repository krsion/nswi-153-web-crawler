using System.Text.Json.Serialization;

namespace WebCrawler.Server.SiteManagement.Models
{
    public class Tag
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        [JsonIgnore]
        public IEnumerable<WebsiteRecord>? WebsiteRecords { get; set; }
    }
}
