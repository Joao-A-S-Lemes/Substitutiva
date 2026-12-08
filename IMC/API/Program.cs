using System.Xml.Serialization;
using API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AppDataContext>();

builder.Services.AddCors(options =>
    options.AddPolicy("Acesso Total",
        configs => configs.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod())
);

var app = builder.Build();

app.MapGet("/", () => "Registros");

//POST /api/imc/cadastrar
app.MapPost("/api/imc/cadastrar",
    ([FromServices] AppDataContext ctx, [FromBody] Registro registro) =>
    {
        registro.Imc = registro.Peso / (registro.Altura * registro.Altura);

        if (registro.Imc < (18 + (5 / 10)))
        {
            registro.Classificacao = "Magreza";
        }
        if (registro.Imc >= (18 + (5 / 10)) && registro.Imc < 25)
        {
            registro.Classificacao = "Normal";
        }
        if (registro.Imc >= 25 && registro.Imc < 30)
        {
            registro.Classificacao = "Sobrepeso";
        }
        if (registro.Imc >= 30 && registro.Imc < 35)
        {
            registro.Classificacao = "Obesidade I";
        }
        if (registro.Imc >= 35 && registro.Imc < 40)
        {
            registro.Classificacao = "Obesidade II";
        }
        if (registro.Imc >= 40)
        {
            registro.Classificacao = "Obesidade III";
        }

        registro.DataCriacao = DateTime.Now;
        ctx.Registros.Add(registro);
        ctx.SaveChanges();
        return Results.Created("", registro);
    });

    //GET /api/imc/listar
app.MapGet("/api/imc/listar", ([FromServices] AppDataContext ctx) =>
{
    if (ctx.Registros.Any())
    {
        return Results.Ok(ctx.Registros.ToList());
    }
    return Results.NotFound("Nenhum registro encontrado");
});

app.MapPut("/api/imc/alterar/{id}",
    ([FromServices] AppDataContext ctx, [FromRoute] int id, [FromBody] Registro registroAlterado) =>
{
    Registro? registroEncontrado = ctx.Registros.Find(id);
    if (registroEncontrado is null)
    {
        return Results.NotFound("Registro não encontrado!");
    }

    registroEncontrado.Altura = registroAlterado.Altura;
    registroEncontrado.Peso = registroAlterado.Peso;
    registroAlterado.Imc = registroAlterado.Peso / (registroAlterado.Altura * registroAlterado.Altura);
    registroEncontrado.Imc = registroAlterado.Imc;

    if (registroAlterado.Imc < (18 + (5 / 10)))
        {
            registroAlterado.Classificacao = "Magreza";
        }
        if (registroAlterado.Imc >= (18 + (5 / 10)) && registroAlterado.Imc < 25)
        {
            registroAlterado.Classificacao = "Normal";
        }
        if (registroAlterado.Imc >= 25 && registroAlterado.Imc < 30)
        {
            registroAlterado.Classificacao = "Sobrepeso";
        }
        if (registroAlterado.Imc >= 30 && registroAlterado.Imc < 35)
        {
            registroAlterado.Classificacao = "Obesidade I";
        }
        if (registroAlterado.Imc >= 35 && registroAlterado.Imc < 40)
        {
            registroAlterado.Classificacao = "Obesidade II";
        }
        if (registroAlterado.Imc >= 40)
        {
            registroAlterado.Classificacao = "Obesidade III";
        }

    registroEncontrado.Classificacao = registroAlterado.Classificacao;

    ctx.Registros.Update(registroEncontrado);
    ctx.SaveChanges();
    return Results.Ok(registroEncontrado);
});

//GET /imc/listarporstatus
app.MapGet("/api/imc/listarporstatus/{classificacao}", ([FromServices] AppDataContext ctx, [FromRoute] string classificacao) =>
{
    return Results.Ok(ctx.Registros.Where(x => x.Classificacao == classificacao));
});

app.UseCors("Acesso Total");
app.Run();