// #define TEST_EXECUTOR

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

            Action<DbContextOptionsBuilder> ConfigureOptions = options =>
            {
                options.UseNpgsql(builder.Configuration.GetConnectionString("SiteManagementDbContext"));
            };

            builder.Services.AddDbContext<SiteManagementDbContext>(ConfigureOptions);
            var optBuilder = new DbContextOptionsBuilder<SiteManagementDbContext>();
            ConfigureOptions(optBuilder);
            var executor = new Executor(optBuilder.Options);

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

#if TEST_EXECUTOR
            ExecutorTest.RunTest(optBuilder.Options);
#endif

            app.Run();
        }
    }
}
