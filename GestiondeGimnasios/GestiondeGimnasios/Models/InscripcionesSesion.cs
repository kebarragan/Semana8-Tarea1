using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace GestiondeGimnasios.Models
{
    public class InscripcionesSesion
    {
        public int Id { get; set; }

        public int MiembroId { get; set; }
        public Miembro? Miembro { get; set; }
        public int SesionId { get; set; }
        public SesionesEntrenamiento? Sesion { get; set; }
       
        public DateTime FechaInscripcion { get; set; } = DateTime.UtcNow;
 
        public string Estado { get; set; } = "A"; 

    }
}
