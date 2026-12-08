
using CalculadoraCDB.Domain.Interfaces;
using CalculadoraCDB.Application.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Injeção de dependências
builder.Services.AddScoped<
    ICalculadoraCdbService,
    CalculadoraCdbService>();

builder.Services.AddCors(opcoes =>
{
    opcoes.AddPolicy("Angular", politica =>
    {
        politica
            .WithOrigins("http://localhost:4200")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});


var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

if (!app.Environment.IsDevelopment())
{
    app.UseHttpsRedirection();
}

app.UseCors("Angular");

app.MapControllers();

app.Run();
