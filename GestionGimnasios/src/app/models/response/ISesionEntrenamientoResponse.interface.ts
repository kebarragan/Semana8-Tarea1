export interface  ISesionEntrenamientoResponse {
  id: number;
  titulo: string;
  fechaHoraInicio: string;
  duracionMinutos: number;
  lugar: string;
  entrenadorId: number;
  entrenador: null;
  inscripciones: any[];
}