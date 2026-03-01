using Microsoft.EntityFrameworkCore;

namespace GestiondeGimnasios.Models
{
    public class DbGimnasiosContext : DbContext
    {
        public DbGimnasiosContext(DbContextOptions<DbGimnasiosContext> options) : base(options)
        {

        }
        public DbSet<Miembro> Miembros { get; set; }
        public DbSet<Entrenadores> Entrenadores { get; set; }
        public DbSet<SesionesEntrenamiento> SesionesEntrenamiento { get; set; }
        public DbSet<InscripcionesSesion> InscripcionesSesion { get; set; }
    }
    
}
