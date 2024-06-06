using WebCrawler.Server.SiteManagement.Models;

namespace WebCrawler.Server.ExecutionManagement
{
    public sealed class ExecutionRecord

    {
        public enum ExecutionStatus
        {
            InProgress,
            Success,
            ServerError,
            // ... add more as needed
        }

        public WebsiteRecord Website { get; set; }
        public ExecutionStatus Status { get; set; }
        public int SitesCrawled { get; set; }
        public DateTime StartTime { get; set; }
        public DateTime EndTime { get; set; }

        public ExecutionRecord(
            WebsiteRecord website,
            int sitesCrawled,
            DateTime startTime,
            DateTime endTime,
            ExecutionStatus status = ExecutionStatus.Success
        )
        {
            Website = website;
            Status = status;
            SitesCrawled = sitesCrawled;
            StartTime = startTime;
            EndTime = endTime;
        }
    }
}
