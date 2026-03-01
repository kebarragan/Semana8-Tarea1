namespace GestiondeGimnasios.Models.Dto.Request
{
    public class InscripcionesSesionDto
    {
        public int? Id { get; set; }

        public int MiembroId { get; set; } 
        public int SesionId { get; set; } 

        public DateTime FechaInscripcion { get; set; } = DateTime.UtcNow;

        public string Estado { get; set; } = "A";



    }
}
