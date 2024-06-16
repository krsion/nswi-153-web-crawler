using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

using WebCrawler.Server.SiteManagement.Models;

namespace Server.SiteManagement.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class WebsiteRecordsController : ControllerBase
    {
        private readonly SiteManagementDbContext _context;

        public WebsiteRecordsController(SiteManagementDbContext context)
        {
            _context = context;
        }

        // GET: api/WebsiteRecords
        [HttpGet]
        public async Task<ActionResult<IEnumerable<WebsiteRecord>>> GetWebsiteRecords()
        {
            return await _context.WebsiteRecords.ToListAsync();
        }

        // GET: api/WebsiteRecords/5
        [HttpGet("{id}")]
        public async Task<ActionResult<WebsiteRecord>> GetWebsiteRecord(int id)
        {
            // var websiteRecord = await _context.WebsiteRecords.FindAsync(id);
            var websiteRecord = await _context.WebsiteRecords
                // .Include(r => r.CrawledWebsites)
                .Include(r => r.Executions)
                .Where(r => r.Id == id)
                .FirstOrDefaultAsync();

            if (websiteRecord == null)
            {
                return NotFound();
            }

            return websiteRecord;
        }

        // PUT: api/WebsiteRecords/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutWebsiteRecord(int id, WebsiteRecord websiteRecord)
        {
            if (websiteRecord == null)
            {
                return BadRequest();
            }

            if (id != websiteRecord.Id)
            {
                return BadRequest();
            }

            _context.Entry(websiteRecord).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!WebsiteRecordExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // POST: api/WebsiteRecords
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<WebsiteRecord>> PostWebsiteRecord(WebsiteRecord websiteRecord)
        {
            if (websiteRecord == null)
            {
                return BadRequest();
            }

            _context.WebsiteRecords.Add(websiteRecord);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(websiteRecord), new { id = websiteRecord.Id }, websiteRecord);
        }

        // DELETE: api/WebsiteRecords/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteWebsiteRecord(int id)
        {
            var websiteRecord = await _context.WebsiteRecords.FindAsync(id);
            if (websiteRecord == null)
            {
                return NotFound();
            }

            _context.WebsiteRecords.Remove(websiteRecord);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool WebsiteRecordExists(int id)
        {
            return _context.WebsiteRecords.Any(e => e.Id == id);
        }
    }
}
