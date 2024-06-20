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
        public async Task<ActionResult<IEnumerable<ExecutionDto>>> GetExecutions(int pageNumber = 1, int pageSize = 10, int? webSiteRecordId = null)
        {
            var executions = webSiteRecordId.HasValue ? _context.Executions.Where(e => e.WebsiteId == webSiteRecordId) : _context.Executions;
            return await executions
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
        }
    }
}
