using Microsoft.EntityFrameworkCore;
namespace API.Models;
public class AppDataContext : DbContext
{
    public DbSet<Registro> Registros { get; set; }
    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        optionsBuilder.UseSqlite("Data Source=JOAO_ANTONIO.db");
    }
}