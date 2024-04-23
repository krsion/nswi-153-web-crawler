using Microsoft.EntityFrameworkCore;

namespace WebCrawler.Server.SiteManagement.Models
{
    public class SiteManagementDbContext : DbContext
    {
        public SiteManagementDbContext(DbContextOptions<SiteManagementDbContext> options)
            : base(options)
        { }

        public DbSet<WebsiteRecord> WebsiteRecords { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configure your entities here. For example:
            // modelBuilder.Entity<YourEntity>().HasKey(e => e.Id);
        }
    }
}