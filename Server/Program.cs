using Microsoft.EntityFrameworkCore;

using WebCrawler.Server.ExecutionManagement;
using WebCrawler.Server.SiteManagement.Models;

namespace WebCrawler.Server
{
    internal sealed class Program
    {
        private static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Add services to the container.
            // Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
            builder.Services.AddControllers();
            builder.Services.AddEndpointsApiExplorer();
            builder.Services.AddSwaggerGen();
            builder.Services.AddDbContext<SiteManagementDbContext>(options =>
            {
                options.UseNpgsql(builder.Configuration.GetConnectionString("SiteManagementDbContext"));
            });

            var executor = new Executor(builder.Configuration.GetConnectionString("SiteManagementDbContext"));

            var app = builder.Build();

            // Configure the HTTP request pipeline.
            if (app.Environment.IsDevelopment())
            {
                app.UseSwagger();
                app.UseSwaggerUI();
            }

            //app.UseHttpsRedirection();
            app.MapControllers();

            executor.Launch();
            app.Run();
        }
    }
}
