using System.Text.Json.Serialization;

namespace WebCrawler;

[JsonConverter(typeof(JsonStringEnumConverter))]
public enum SortByFieldDto
{
    Id,
    Url,
    LastExecutionStartDate
}
