using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace GestiondeGimnasios.Models
{
    public class SesionesEntrenamiento
    {

        public int Id { get; set; }


        public string Titulo { get; set; }

  
        public DateTime FechaHoraInicio { get; set; }
 
        public int DuracionMinutos { get; set; }

 
        public string? Lugar { get; set; }

 
        public int EntrenadorId { get; set; }

        public Entrenadores? Entrenador { get; set; }

    
        public ICollection<InscripcionesSesion> Inscripciones { get; set; } = new List<InscripcionesSesion>();

    }
}
