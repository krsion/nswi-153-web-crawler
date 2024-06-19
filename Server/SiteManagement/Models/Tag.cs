using System.Text.Json;
using System.Text.Json.Serialization;

namespace WebCrawler.Server.SiteManagement.Models
{
    [JsonConverter(typeof(TagConverter))]
    public class Tag
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        [JsonIgnore]
        public IEnumerable<WebsiteRecord>? WebsiteRecords { get; set; }
    }

    public class TagConverter : JsonConverter<Tag>
    {
        public override Tag? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
        {
            var v = reader.GetString();
            return v is null ? null : new Tag() { Name = v };
        }

        public override void Write(Utf8JsonWriter writer, Tag value, JsonSerializerOptions options)
        {
            writer.WriteStringValue(value.Name);
        }
    }
}
