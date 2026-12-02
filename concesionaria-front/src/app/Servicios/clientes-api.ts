import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';
import { Cliente } from '../modelos/cliente';

@Service()
export class ClientesApi {

  private http = inject(HttpClient);
  private url = `${environment.apiURL}/Clientes`;

  listar() : Observable<Cliente[]>{
    return this.http.get<Cliente[]>(this.url);
  }
}
