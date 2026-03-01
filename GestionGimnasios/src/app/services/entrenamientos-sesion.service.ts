import { Injectable } from '@angular/core';
import { ISesionEntrenamientoResponse } from '../models/response/ISesionEntrenamientoResponse.interface';
import { ISesionInscripcionesRequest } from '../models/request/ISesionInscripcionesRequest.interface';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class SesionesEntrenamientoService {

   RUTA_API ='https://localhost:7103/api/SesionesEntrenamientos';
  constructor (private http: HttpClient) { }

    todos(): Observable<(ISesionEntrenamientoResponse[])>{
      return this.http.get<ISesionEntrenamientoResponse[]>(this.RUTA_API);
    }

    nuevo(miembro: ISesionInscripcionesRequest): Observable<ISesionEntrenamientoResponse> {
    return this.http.post<ISesionEntrenamientoResponse>(this.RUTA_API, miembro);
  }

  editar(libro: ISesionInscripcionesRequest): Observable<ISesionEntrenamientoResponse> {
    return this.http.put<ISesionEntrenamientoResponse>(this.RUTA_API + '/' + libro.id, libro);
  }

  eliminar(idlibro: number): Observable<any> {
    return this.http.delete(this.RUTA_API + '/' + idlibro);
  }
}
