namespace GestiondeGimnasios.Models.Dto.Request
{
    public class EntrenadoresDto
    {
        public int? Id { get; set; }
        public string Nombre { get; set; } = string.Empty;

        public string Especialidad { get; set; } = string.Empty;

        public string? Telefono { get; set; }

        public string? Email { get; set; }

    }
}
