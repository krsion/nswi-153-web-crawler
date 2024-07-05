using System.Text.Json.Serialization;

namespace WebCrawler;

[JsonConverter(typeof(JsonStringEnumConverter))]
public enum FilterByFieldDto
{
    Url,
    Label,
    Tag
}
