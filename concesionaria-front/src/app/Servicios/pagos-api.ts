import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PagosApi {
  private http = inject(HttpClient);
  private url = `${environment.apiURL}/pagos`;

  crearSesion(noSerie: string, noCliente: string): Observable<{ url: string }> {
    return this.http.post<{ url: string }>(`${this.url}/CrearSesion`, { noSerie, noCliente });
  }

  confirmar(sessionId: string): Observable<unknown> {
    return this.http.post(`${this.url}/Confirmar?sessionId=${encodeURIComponent(sessionId)}`, null);
  }
}