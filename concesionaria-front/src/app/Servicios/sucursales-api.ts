import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Sucursal } from '../modelos/sucursal';

@Injectable({
  providedIn: 'root',
})
export class SucursalesApi {
  private http = inject(HttpClient);
  private url = `${environment.apiURL}/sucursales`;

  listar(): Observable<Sucursal[]> {
    return this.http.get<Sucursal[]>(this.url);
  }
}