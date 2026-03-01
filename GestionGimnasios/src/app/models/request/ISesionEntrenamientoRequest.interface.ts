export interface ISesionEntrenamientoRequest {
  id: number;
  titulo: string;
  fechaHoraInicio: string;
  duracionMinutos: number;
  lugar: string;
  entrenadorId: number;
}