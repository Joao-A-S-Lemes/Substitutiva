namespace API.Models;
public class Registro
{
    public int Id { get; set; }
    public string? Nome { get; set; }
    public decimal Altura {get;set;}
    public decimal Peso {get;set;}
    public decimal Imc {get;set;}
    public string? Classificacao { get; set; }
    public DateTime DataCriacao { get; set; }
}