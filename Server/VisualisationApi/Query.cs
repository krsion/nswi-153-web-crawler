namespace WebCrawler
{
    public class WebPage
    {
        [ID]
        public required int Identifier { get; set; }
        public required string Label { get; set; }
        public required string Url { get; set; }
        public required string Regexp { get; set; }
        public required IEnumerable<string> Tags { get; set; }
        public bool Active { get; set; }
    }

    public class Node
    {
        public string? Title { get; set; }
        public required string Url { get; set; }
        public string? CrawlTime { get; set; }
        public required IEnumerable<Node> Links { get; set; }
        public required WebPage Owner { get; set; }
    }

    public class Query
    {
        static readonly WebPage s_page = new() { Identifier = 1, Label = "C# in depth", Url = "https://www.manning.com/books/c-sharp-in-depth", Regexp = "C# in depth", Tags = ["C#"], Active = true };
        // list of books
        public IEnumerable<WebPage> GetWebsites() => [s_page];
        public IEnumerable<Node> GetNodes([ID] IEnumerable<int>? webPages) => [
            new() { Title = "C# in depth", Url = "https://www.manning.com/books/c-sharp-in-depth", CrawlTime = "2021-09-01T00:00:00Z", Links = [], Owner = s_page },
        ];
    }
}
