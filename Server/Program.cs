// #define TEST_EXECUTOR

using Microsoft.EntityFrameworkCore;

namespace WebCrawler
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
            builder.Services.AddGraphQLServer().AddQueryType<Query>();

            Action<DbContextOptionsBuilder> ConfigureOptions = options =>
            {
                options.UseNpgsql(builder.Configuration.GetConnectionString("SiteManagementDbContext"));
            };

            builder.Services.AddDbContext<SiteManagementDbContext>(ConfigureOptions);
            var optBuilder = new DbContextOptionsBuilder<SiteManagementDbContext>();
            ConfigureOptions(optBuilder);
            var executor = new Executor(optBuilder.Options);
            Query.SetDbContextOptions(optBuilder.Options);

            var app = builder.Build();

            // Configure the HTTP request pipeline.
            if (app.Environment.IsDevelopment())
            {
                app.UseSwagger();
                app.UseSwaggerUI();
            }

            //app.UseHttpsRedirection();
            app.MapControllers();
            app.MapGraphQL(path: "/api/graphql");


            executor.Launch();

            //#if TEST_EXECUTOR
            ExecutorTest.RunTest(optBuilder.Options);
            //#endif

            app.Run();
        }
    }
}
