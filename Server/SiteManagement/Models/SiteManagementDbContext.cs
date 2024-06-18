using Microsoft.EntityFrameworkCore;

using WebCrawler.Server.ExecutionManagement;

namespace WebCrawler.Server.SiteManagement.Models
{
    public class SiteManagementDbContext : DbContext
    {
        public SiteManagementDbContext(DbContextOptions<SiteManagementDbContext> options)
            : base(options)
        { }

        public DbSet<WebsiteRecord> WebsiteRecords { get; set; }
        public DbSet<Tag> Tags { get; set; }
        public DbSet<Execution> Executions { get; set; }
        public DbSet<CrawledWebsite> CrawledWebsites { get; set; }
        public DbSet<WebsiteLink> WebsiteLinks { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configure your entities here. For example:
            // modelBuilder.Entity<YourEntity>().HasKey(e => e.Id);
        }
    }
}
