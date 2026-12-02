import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Venta } from '../modelos/venta';

@Injectable({
  providedIn: 'root',
})
export class VentasApi {
  private http = inject(HttpClient);
  private url = `${environment.apiURL}/Ventas`;

  listar(): Observable<Venta[]> {
    return this.http.get<Venta[]>(`${this.url}/VentasConDatos`);
  }
}