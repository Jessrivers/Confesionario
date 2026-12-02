import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Cliente } from '../modelos/cliente';

@Injectable({
  providedIn: 'root',
})
export class ClientesApi {
  private http = inject(HttpClient);
  private url = `${environment.apiURL}/Clientes`;

  listar(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.url);
  }
}