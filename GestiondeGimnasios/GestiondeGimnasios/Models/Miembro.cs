using System.ComponentModel.DataAnnotations.Schema;

namespace GestiondeGimnasios.Models
{
  
    public class Miembro
    {
        public int Id { get; set; }                
        public string Nombre { get; set; } = string.Empty;
         
        public string Apellido { get; set; } = string.Empty;
         
        public DateTime FechaNacimiento { get; set; }

        public string TipoMembresia { get; set; } = string.Empty;
         
        public ICollection<InscripcionesSesion> Inscripciones { get; set; } = new List<InscripcionesSesion>();

    }
}
