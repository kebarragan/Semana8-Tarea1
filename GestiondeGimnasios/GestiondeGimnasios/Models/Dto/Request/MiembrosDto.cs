namespace GestiondeGimnasios.Models.Dto.Request
{
    public class MiembrosDto
    {
        public int? Id { get; set; }
        public string Nombre { get; set; } = string.Empty;

        public string Apellido { get; set; } = string.Empty;

        public DateTime FechaNacimiento { get; set; }

        public string TipoMembresia { get; set; } = string.Empty;
    }
}
