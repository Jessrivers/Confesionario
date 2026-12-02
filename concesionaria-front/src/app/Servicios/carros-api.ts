import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { Carro } from '../modelos/carro';

@Service()
export class CarrosApi {
  private http = inject(HttpClient);
  private url = `${environment.apiURL}/Carros`;

  listar(): Observable<Carro[]> {
    return this.http.get<Carro[]>(`${this.url}/Catalogo`);
  }

  obtenerPorSerie(ns: string): Observable<Carro> {
    return this.http.get<Carro>(`${this.url}/CarroPorNS`, {
      params: { ns },

      
    });
  }
    crear(carro : Carro) : Observable<Carro>{
    return this.http.post<Carro>(this.url, carro);
  }
    actualizar(ns : string, carro : Carro) : Observable<void>{
    return this.http.put<void>(`${this.url}?ns=${ns}`, carro);
  }

  eliminar(ns : string) : Observable<void>{
    return this.http.delete<void>(`${this.url}?ns=${ns}`);
  }
}