import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';
import { Venta } from '../modelos/venta';

@Service()
export class VentasApi {

  private http = inject(HttpClient);
  private url = `${environment.apiURL}/Ventas`;

  listar() : Observable<Venta[]>{
    return this.http.get<Venta[]>(`${this.url}/VentasConDatos`);
  }
}
