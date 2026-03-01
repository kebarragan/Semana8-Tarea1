namespace GestiondeGimnasios.Models.Dto.Request
{
    public class SesionesDto
    {
        public int? Id { get; set; }

        public string Titulo { get; set; }


        public DateTime FechaHoraInicio { get; set; }

        public int DuracionMinutos { get; set; }


        public string? Lugar { get; set; }


        public int EntrenadorId { get; set; }
         
    }
}
