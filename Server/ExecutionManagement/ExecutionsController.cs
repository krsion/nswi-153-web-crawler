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
        public async Task<ActionResult<IEnumerable<ExecutionDto>>> GetExecutions()
        {
            return await _context.Executions
                .Include(e => e.Website)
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
        }
    }
}
