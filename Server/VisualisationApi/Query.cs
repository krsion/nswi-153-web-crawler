using System.Globalization;

using Microsoft.EntityFrameworkCore;

namespace WebCrawler
{
    public class WebPage
    {
        [ID]
        public int Identifier { get; set; }
        public string Label { get; set; }
        public string Url { get; set; }
        public string Regexp { get; set; }
        public IEnumerable<string> Tags { get; set; }
        public bool Active { get; set; }

        public WebPage(WebsiteRecord websiteRecord)
        {
            Identifier = websiteRecord.Id;
            Label = websiteRecord.Label!;
            Url = websiteRecord.Url!.ToString();
            Regexp = websiteRecord.BoundaryRegExp!;
            Tags = websiteRecord.Tags.Select(t => t.Name);
            Active = websiteRecord.IsActive;
        }
    }

    public class Node
    {
        private readonly SiteManagementDbContext _context;

        public string? Title { get; set; }
        public string Url { get; set; }
        public string? CrawlTime { get; set; }
        public int OwnerId { get; set; }
        private readonly IEnumerable<Uri> _linkUrls;
        public IEnumerable<string> LinkUrls { get; set; }

        public IEnumerable<Node> Links()
        {
            if (!_linkUrls.Any()) { return []; }

            return _context.CrawledWebsites
                .Where(w => w.OriginId == OwnerId && _linkUrls.Contains(w.Url!))
                .Include(w => w.Links)
                .Select(w => new Node(_context, w));
        }

        public WebPage Owner() => new(_context.WebsiteRecords.Find(OwnerId)!);

        public Node(SiteManagementDbContext context, CrawledWebsite crawledWebsite)
        {
            _context = context;
            Url = crawledWebsite.Url!.ToString();
            OwnerId = crawledWebsite.OriginId;
            if (crawledWebsite.Title != null)
            { // equivalent to "was crawled"
                Title = crawledWebsite.Title;
                CrawlTime = crawledWebsite.CrawlTime.ToString(CultureInfo.InvariantCulture);
                _linkUrls = crawledWebsite.Links.Select(l => l.Destination!).ToList();
                LinkUrls = _linkUrls.Select(url => url.ToString());
            }
            else
            {
                Title = null;
                CrawlTime = null;
                _linkUrls = [];
                LinkUrls = [];
            }
        }
    }

    public class Query
    {
        // db access is required because of recursive resolving
        // context needs to be transferred somehow
        // doing it using a static member is dirty but should be functional
        private static DbContextOptions<SiteManagementDbContext>? s_options;

        public static void SetDbContextOptions(DbContextOptions<SiteManagementDbContext> options)
        {
            s_options = options;
        }

        public IEnumerable<WebPage> GetWebsites()
        {
            if (s_options == null) { return []; }
            var context = new SiteManagementDbContext(s_options);

            return context.WebsiteRecords
                .Include(s => s.Tags)
                .Select(w => new WebPage(w));
        }

        public IEnumerable<Node> GetNodes([ID] IEnumerable<int>? webPages)
        {
            if (s_options == null || webPages == null) { return []; }
            var context = new SiteManagementDbContext(s_options);

            return context.CrawledWebsites
                .Where(w => webPages.Contains(w.OriginId))
                .Include(w => w.Links)
                .Select(n => new Node(context, n));
        }
    }
}
