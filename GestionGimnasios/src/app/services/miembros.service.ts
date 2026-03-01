import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IMiembrosRequest } from '../models/request/IMiembrosRequest.interface';
import { IMiembrosResponse } from '../models/response/IMiembrosResponse.interface';



@Injectable({
  providedIn: 'root'
})
export class MiembrosService {
   RUTA_API ='https://localhost:7103/api/Miembros';
  constructor (private http: HttpClient) { }

    todos(): Observable<(IMiembrosResponse[])>{
      return this.http.get<IMiembrosResponse[]>(this.RUTA_API);
    }

    nuevo(miembro: IMiembrosRequest): Observable<IMiembrosResponse> {
    return this.http.post<IMiembrosResponse>(this.RUTA_API, miembro);
  }

  editar(miembro: IMiembrosRequest): Observable<IMiembrosResponse> {
    return this.http.put<IMiembrosResponse>(this.RUTA_API + '/' + miembro.id, miembro);
  }

  eliminar(idmiembro: number): Observable<any> {
    return this.http.delete(this.RUTA_API + '/' + idmiembro);
  }
  
}
