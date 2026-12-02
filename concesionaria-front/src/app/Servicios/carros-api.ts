import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Carro } from '../modelos/carro';

@Injectable({
  providedIn: 'root',
})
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
}