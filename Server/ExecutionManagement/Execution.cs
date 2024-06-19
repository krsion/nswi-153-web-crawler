using System.Text.Json.Serialization;

using WebCrawler.Server.SiteManagement.Models;

namespace WebCrawler.Server.ExecutionManagement
{
    public sealed class Execution

    {
        public enum ExecutionStatus
        {
            InProgress,
            Success,
            ServerError,
            // ... add more as needed
        }

        public int Id { get; set; }
        public int WebsiteId { get; set; }

        [JsonIgnore]
        public WebsiteRecord Website { get; set; } = null!;
        public ExecutionStatus Status { get; set; }
        public int SitesCrawled { get; set; }
        public DateTime StartTime { get; set; }
        public DateTime EndTime { get; set; }
    }
}
