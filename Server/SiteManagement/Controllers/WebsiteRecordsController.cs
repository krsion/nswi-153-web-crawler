using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;


namespace WebCrawler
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
        public async Task<ActionResult<IEnumerable<WebsiteRecord>>> GetWebsiteRecords(
            int pageNumber = 1,
            int pageSize = 20,
            bool sortingAscending = true,
            SortByFieldDto sortingByField = SortByFieldDto.Id,
            string filterValue = "",
            FilterByFieldDto filterByField = FilterByFieldDto.Url
        )
        {
            IQueryable<WebsiteRecord> query = _context.WebsiteRecords.Include(r => r.Tags);
            if (!string.IsNullOrEmpty(filterValue))
            {
                query = filterByField switch
                {
                    FilterByFieldDto.Url => query.Where(
                        r => r.Url != null &&
                        Uri.IsWellFormedUriString(filterValue, UriKind.RelativeOrAbsolute) &&
                        r.Url.Equals(new Uri(filterValue))),
                    FilterByFieldDto.Label => query.Where(r => r.Label != null && r.Label.Contains(filterValue)),
                    FilterByFieldDto.Tag => query.Where(r => r.Tags.Any(t => t.Name == filterValue)),
                    _ => query
                };
            }

            query = sortingByField switch
            {
                SortByFieldDto.Id => sortingAscending
                    ? query
                    : query.OrderDescending(),
                SortByFieldDto.Url => sortingAscending
                    ? query.OrderBy(r => r.Url)
                    : query.OrderByDescending(r => r.Url),
                SortByFieldDto.LastExecutionStartDate => sortingAscending
                    ? query.OrderBy(r => r.LastExecutionStartDate)
                    : query.OrderByDescending(r => r.LastExecutionStartDate),
                _ => query
            };

            return await query
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();
        }
        // GET: api/WebsiteRecords/5
        [HttpGet("{id}")]
        public async Task<ActionResult<WebsiteRecord>> GetWebsiteRecord(int id)
        {
            // var websiteRecord = await _context.WebsiteRecords.FindAsync(id);
            var websiteRecord = await _context.WebsiteRecords
                // .Include(r => r.CrawledWebsites)
                .Include(r => r.Executions)
                .Include(r => r.Tags)
                .Where(r => r.Id == id)
                .FirstOrDefaultAsync();

            if (websiteRecord == null)
            {
                return NotFound();
            }

            return websiteRecord;
        }

        [HttpGet("{id}/Execute")]
        public async Task<IActionResult> ExecuteWebsiteRecord(int id)
        {
            var websiteRecord = await _context.WebsiteRecords
                .Include(r => r.Executions)
                .Where(r => r.Id == id)
                .ExecuteUpdateAsync(setters =>
                    setters.SetProperty(r => r.ManuallySchedulled, true));

            return NoContent();
        }

        // PUT: api/WebsiteRecords/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutWebsiteRecord(int id, WebsiteRecordDto websiteRecord)
        {
            if (websiteRecord == null)
            {
                return BadRequest();
            }

            if (websiteRecord.Id is not null && websiteRecord.Id != id)
            {
                return BadRequest();
            }

            var record = _context.WebsiteRecords
                .Include(r => r.Tags)
                .ThenInclude(t => t.WebsiteRecords)
                .Single(r => r.Id == id);

            if (record == null)
            {
                return NotFound();
            }

            var tagsToCreate = websiteRecord.Tags.Where(tag => !_context.Tags.Any(t => t.Name == tag));
            var tagsToRemove = record.Tags
                .Where(t => websiteRecord.Tags is null ? true : !websiteRecord.Tags.Contains(t.Name))
                .Where(t => t.WebsiteRecords?.Count() <= 1)
                .ToList();

            _context.Tags.AddRange(tagsToCreate.Select(tag => new Tag { Name = tag }));
            _context.Tags.RemoveRange(tagsToRemove);
            await _context.SaveChangesAsync();

            record.BoundaryRegExp = websiteRecord.BoundaryRegExp;
            record.Url = websiteRecord.Url;
            record.Label = websiteRecord.Label;
            record.IsActive = websiteRecord.IsActive;
            record.PeriodicityDay = websiteRecord.PeriodicityDay;
            record.PeriodicityHour = websiteRecord.PeriodicityHour;
            record.PeriodicityMinute = websiteRecord.PeriodicityMinute;
            record.Tags = _context.Tags.Where(t => websiteRecord.Tags.Contains(t.Name)).ToList();
            _context.Entry(record).State = EntityState.Modified;
            _context.Entry(record).Collection(r => r.Tags).IsModified = true;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        // POST: api/WebsiteRecords
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<WebsiteRecord>> PostWebsiteRecord(WebsiteRecordDto websiteRecordDto)
        {
            if (websiteRecordDto == null)
            {
                return BadRequest();
            }
            var tags = new List<Tag>();
            if (websiteRecordDto.Tags != null)
            {
                _context.Tags.AddRange(websiteRecordDto.Tags.Where(tag => !_context.Tags.Any(t => t.Name == tag)).Select(tag => new Tag { Name = tag }));
                await _context.SaveChangesAsync();
                tags = _context.Tags.Where(t => websiteRecordDto.Tags.Contains(t.Name)).ToList();
            }

            var record = new WebsiteRecord()
            {
                BoundaryRegExp = websiteRecordDto.BoundaryRegExp,
                Url = websiteRecordDto.Url,
                Label = websiteRecordDto.Label,
                IsActive = websiteRecordDto.IsActive,
                PeriodicityDay = websiteRecordDto.PeriodicityDay,
                PeriodicityHour = websiteRecordDto.PeriodicityHour,
                PeriodicityMinute = websiteRecordDto.PeriodicityMinute,
                Tags = tags
            };

            _context.Add(record);

            await _context.SaveChangesAsync();
            websiteRecordDto.Id = websiteRecordDto.Id;

            return Created($"/api/WebsiteRecords/{record.Id}", new { Id = record.Id });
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
