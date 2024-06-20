using System.Collections;
using System.Text.RegularExpressions;

using WebCrawler.Server.ExecutionManagement;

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
        public bool IsActive { get; set; }
        public bool ManuallySchedulled { get; set; }
        public ICollection<Tag> Tags { get; set; } = new List<Tag>();
        public ICollection<CrawledWebsite> CrawledWebsites { get; } = new List<CrawledWebsite>();
        public ICollection<Execution> Executions { get; } = new List<Execution>();
        public DateTime? LastExecutionStartDate { get; set; }
        public Execution.ExecutionStatus? LastExecutionStatus { get; set; }

        #region DynamicGetters

        public static TimeSpan GetPeriodicity(WebsiteRecord record) =>
            new(record.PeriodicityDay, record.PeriodicityHour, record.PeriodicityMinute, 0);

        public static Execution? GetLastExecution(WebsiteRecord record) =>
            record.Executions?.OrderByDescending(e => e.StartTime).FirstOrDefault();

        public static bool NeedsCrawling(WebsiteRecord record)
        {
            if (record.ManuallySchedulled &&
                (
                    record.LastExecutionStatus == null ||
                    record.LastExecutionStatus != Execution.ExecutionStatus.InProgress
                )
            ) { return true; }

            var lastExecution = GetLastExecution(record);

            if (!record.IsActive) { return false; }

            if (lastExecution == null) { return true; }

            if (record.LastExecutionStatus == Execution.ExecutionStatus.InProgress) { return false; }

            return lastExecution.EndTime + GetPeriodicity(record) < DateTime.UtcNow;
        }

        public static Regex GetBoundaryRegex(WebsiteRecord record) =>
            new('^' + record.BoundaryRegExp! + '$');

        #endregion
    }
}
