using WebCrawler.Server.SiteManagement.Models;
using Microsoft.EntityFrameworkCore;

namespace WebCrawler.Server.ExecutionManagement
{
    public static class ExecutorTest
    {
        public static void RunTest(DbContextOptions<SiteManagementDbContext> options)
        {
            var context = new SiteManagementDbContext(options);

            var labelActive = "ExecutorTest-Active";
            var labelInactive = "ExecutorTest-Inactive";

            var labels = context.WebsiteRecords
                .Where(r => r.Label == labelActive || r.Label == labelInactive)
                .Select(r => r.Label)
                .ToHashSet();

            if (!labels.Contains(labelActive))
            {
                context.WebsiteRecords.Add(new WebsiteRecord
                {
                    Label = labelActive,
                    Url = new Uri("https://webik.ms.mff.cuni.cz/nswi153/"),
                    BoundaryRegExp = "https:\\/\\/webik.ms.mff.cuni.cz\\/nswi153.*",
                    PeriodicityDay = 0,
                    PeriodicityHour = 0,
                    PeriodicityMinute = 10,
                    IsActive = true,
                });
            }
            if (!labels.Contains(labelInactive))
            {
                context.WebsiteRecords.Add(new WebsiteRecord
                {
                    Label = labelInactive,
                    Url = new Uri("https://mff.cuni.cz/"),
                    BoundaryRegExp = "https:\\/\\/webik.ms.mff.cuni.cz\\/nswi153.*",
                    PeriodicityDay = 0,
                    PeriodicityHour = 0,
                    PeriodicityMinute = 1,
                    IsActive = false,
                });
            }

            context.SaveChanges();
        }
    }
}
