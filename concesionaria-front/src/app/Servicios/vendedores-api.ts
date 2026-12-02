import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Vendedor } from '../modelos/vendedor';

@Injectable({
  providedIn: 'root',
})
export class VendedoresApi {
  private http = inject(HttpClient);
  private url = `${environment.apiURL}/Vendedores`;

  listar(): Observable<Vendedor[]> {
    return this.http.get<Vendedor[]>(this.url);
  }
}