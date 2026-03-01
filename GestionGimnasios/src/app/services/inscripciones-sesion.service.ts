import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core'; 
import { ISesionInscripcionesRequest } from '../models/request/ISesionInscripcionesRequest.interface';
import { ISesionInscripcionesResponse } from '../models/response/ISesionInscripcionesResponse.interface';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class InscripcionesSesionService {
  RUTA_API ='https://localhost:7103/api/InscripcionesSesion';
  constructor (private http: HttpClient) { }

    todos(): Observable<(ISesionInscripcionesResponse[])>{
      return this.http.get<ISesionInscripcionesResponse[]>(this.RUTA_API);
    }

    nuevo(miembro: ISesionInscripcionesRequest): Observable<ISesionInscripcionesResponse> {
    return this.http.post<ISesionInscripcionesResponse>(this.RUTA_API, miembro);
  }

  editar(libro: ISesionInscripcionesRequest): Observable<ISesionInscripcionesResponse> {
    return this.http.put<ISesionInscripcionesResponse>(this.RUTA_API + '/' + libro.id, libro);
  }

  eliminar(idlibro: number): Observable<any> {
    return this.http.delete(this.RUTA_API + '/' + idlibro);
  }
  
}
