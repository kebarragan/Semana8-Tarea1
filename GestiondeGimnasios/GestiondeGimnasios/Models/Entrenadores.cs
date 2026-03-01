using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace GestiondeGimnasios.Models
{
    public class Entrenadores
    {

        public int Id { get; set; }

        public string Nombre { get; set; } = string.Empty;
         
        public string Especialidad { get; set; } = string.Empty;
         
        public string? Telefono { get; set; }
         
        public string? Email { get; set; }
         
        public ICollection<SesionesEntrenamiento> Sesiones { get; set; } = new List<SesionesEntrenamiento>();

    }
}
