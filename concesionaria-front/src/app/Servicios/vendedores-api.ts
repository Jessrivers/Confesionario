import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';
import { Vendedor } from '../modelos/vendedor';

@Service()
export class VendedoresApi {

  private http = inject(HttpClient);
  private url = `${environment.apiURL}/Vendedores`;

  listar() : Observable<Vendedor[]>{
    return this.http.get<Vendedor[]>(this.url);
  }
}
