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
        public bool Active { get; set; }
        public IEnumerable<Tag>? Tags { get; set; }
        public IEnumerable<CrawledWebsiteRecord>? CrawledWebsites { get; set; }

        // IMPORTANT: Executions should be sorted from latest (closest to the current time) to earliest
        public IEnumerable<ExecutionRecord>? Executions { get; set; }

        #region DynamicGetters

        public TimeSpan Periodicity => new TimeSpan(PeriodicityDay, PeriodicityHour, PeriodicityMinute, 0);

        public ExecutionRecord? LastExecution => Executions?.FirstOrDefault();

        public bool NeedsCrawling
        {
            get
            {
                if (!Active)
                {
                    return false;
                }

                var lastExecution = LastExecution;

                if (lastExecution == null)
                {
                    return true;
                }

                return lastExecution.Status != ExecutionRecord.ExecutionStatus.InProgress &&
                    lastExecution.EndTime + Periodicity < DateTime.Now;
            }
        }

        public Regex BoundaryAsRegex => new Regex('^' + BoundaryRegExp! + '$');
    }

    #endregion
}
