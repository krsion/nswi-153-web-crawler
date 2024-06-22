namespace WebCrawler
{
    public class Book
    {
        public required string Title { get; set; }
        public required Author Author { get; set; }
    }

    public class Author
    {
        public required string Name { get; set; }
    }

    public class Query
    {
        public Book GetBook() =>
            new Book
            {
                Title = "C# in depth.",
                Author = new Author
                {
                    Name = "Jon Skeet"
                }
            };
    }
}
