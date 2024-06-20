using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

using WebCrawler.Server.ExecutionManagement;
using WebCrawler.Server.SiteManagement;
using WebCrawler.Server.SiteManagement.Models;

namespace Server.ExecutionManagement
{
    [Route("api/[controller]")]
    [ApiController]
    public class ExecutionsController
    {
        private readonly SiteManagementDbContext _context;

        public ExecutionsController(SiteManagementDbContext context)
        {
            _context = context;
        }

        [HttpGet()]
        public async Task<ActionResult<object>> GetExecutions(int pageNumber = 1, int pageSize = 20, int? websiteRecordId = null)
        {
            var executions = websiteRecordId.HasValue ? _context.Executions.Where(e => e.WebsiteId == websiteRecordId) : _context.Executions;
            var totalCount = await executions.CountAsync();
            var data = await executions
                .Include(e => e.Website)
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .Select(e => new ExecutionDto
                {
                    Id = e.Id,
                    WebsiteId = e.WebsiteId,
                    WebsiteRecordLabel = e.Website.Label ?? string.Empty,
                    Status = e.Status,
                    SitesCrawled = e.SitesCrawled,
                    StartTime = e.StartTime,
                    EndTime = e.EndTime
                })
                .ToListAsync();

            return new
            {
                TotalCount = totalCount,
                Data = data
            };
        }
    }
}
