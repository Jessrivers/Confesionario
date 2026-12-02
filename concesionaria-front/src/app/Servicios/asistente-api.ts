import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AsistenteApi {
  private http = inject(HttpClient);
  private url = `${environment.apiURL}/asistente`;

  recomendar(mensaje: string): Observable<{ respuesta: string }> {
    return this.http.post<{ respuesta: string }>(`${this.url}/Recomendar`, { mensaje });
  }
}