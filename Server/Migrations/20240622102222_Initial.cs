using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace Server.Migrations
{
    /// <inheritdoc />
    public partial class Initial : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Tags",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    Name = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Tags", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "WebsiteRecords",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    Url = table.Column<string>(type: "text", nullable: true),
                    BoundaryRegExp = table.Column<string>(type: "text", nullable: true),
                    PeriodicityMinute = table.Column<int>(type: "integer", nullable: false),
                    PeriodicityHour = table.Column<int>(type: "integer", nullable: false),
                    PeriodicityDay = table.Column<int>(type: "integer", nullable: false),
                    Label = table.Column<string>(type: "text", nullable: true),
                    IsActive = table.Column<bool>(type: "boolean", nullable: false),
                    ManuallySchedulled = table.Column<bool>(type: "boolean", nullable: false),
                    LastExecutionStartDate = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    LastExecutionStatus = table.Column<int>(type: "integer", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_WebsiteRecords", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "CrawledWebsites",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    OriginId = table.Column<int>(type: "integer", nullable: false),
                    Url = table.Column<string>(type: "text", nullable: true),
                    Title = table.Column<string>(type: "text", nullable: true),
                    CrawlTime = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CrawledWebsites", x => x.Id);
                    table.ForeignKey(
                        name: "FK_CrawledWebsites_WebsiteRecords_OriginId",
                        column: x => x.OriginId,
                        principalTable: "WebsiteRecords",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Executions",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    WebsiteId = table.Column<int>(type: "integer", nullable: false),
                    Status = table.Column<int>(type: "integer", nullable: false),
                    SitesCrawled = table.Column<int>(type: "integer", nullable: false),
                    StartTime = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    EndTime = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Executions", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Executions_WebsiteRecords_WebsiteId",
                        column: x => x.WebsiteId,
                        principalTable: "WebsiteRecords",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "TagWebsiteRecord",
                columns: table => new
                {
                    TagsId = table.Column<int>(type: "integer", nullable: false),
                    WebsiteRecordsId = table.Column<int>(type: "integer", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TagWebsiteRecord", x => new { x.TagsId, x.WebsiteRecordsId });
                    table.ForeignKey(
                        name: "FK_TagWebsiteRecord_Tags_TagsId",
                        column: x => x.TagsId,
                        principalTable: "Tags",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_TagWebsiteRecord_WebsiteRecords_WebsiteRecordsId",
                        column: x => x.WebsiteRecordsId,
                        principalTable: "WebsiteRecords",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "WebsiteLinks",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    CrawledWebsiteId = table.Column<int>(type: "integer", nullable: false),
                    Destination = table.Column<string>(type: "text", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_WebsiteLinks", x => x.Id);
                    table.ForeignKey(
                        name: "FK_WebsiteLinks_CrawledWebsites_CrawledWebsiteId",
                        column: x => x.CrawledWebsiteId,
                        principalTable: "CrawledWebsites",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_CrawledWebsites_OriginId",
                table: "CrawledWebsites",
                column: "OriginId");

            migrationBuilder.CreateIndex(
                name: "IX_Executions_WebsiteId",
                table: "Executions",
                column: "WebsiteId");

            migrationBuilder.CreateIndex(
                name: "IX_TagWebsiteRecord_WebsiteRecordsId",
                table: "TagWebsiteRecord",
                column: "WebsiteRecordsId");

            migrationBuilder.CreateIndex(
                name: "IX_WebsiteLinks_CrawledWebsiteId",
                table: "WebsiteLinks",
                column: "CrawledWebsiteId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Executions");

            migrationBuilder.DropTable(
                name: "TagWebsiteRecord");

            migrationBuilder.DropTable(
                name: "WebsiteLinks");

            migrationBuilder.DropTable(
                name: "Tags");

            migrationBuilder.DropTable(
                name: "CrawledWebsites");

            migrationBuilder.DropTable(
                name: "WebsiteRecords");
        }
    }
}
