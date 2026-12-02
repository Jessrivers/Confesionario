using System.Text.Json.Serialization;
using ConcesionariaAPI.Models;
using Microsoft.EntityFrameworkCore;
using ConcesionariaAPI.Hubs;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<ConcesionariaDbContext>(opciones =>
    opciones.UseSqlServer(builder.Configuration.GetConnectionString("SqlServerConnection"))
);

builder.Services.AddCors(opciones =>
    opciones.AddPolicy("ConcesionariaPolicy", policy =>
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials()
    )
);

builder.Services.AddControllers().AddJsonOptions(
    x => x.JsonSerializerOptions.ReferenceHandler = ReferenceHandler.IgnoreCycles
);
builder.Services.AddSignalR();
builder.Services.AddOpenApi();
builder.Services.AddHttpClient();

Stripe.StripeConfiguration.ApiKey = builder.Configuration["Stripe:SecretKey"];

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}
else
{
    app.UseHttpsRedirection();
}

app.UseCors("ConcesionariaPolicy");
app.UseAuthorization();

app.MapControllers();
app.MapHub<UbicacionHub>("/SocketUbicacion");

app.Run();