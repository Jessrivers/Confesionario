import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';
import { GraficaMarca } from '../modelos/grafica-marca';
import { GraficaSucursal } from '../modelos/grafica-sucursal';
import { GraficaTipo } from '../modelos/grafica-tipo';

@Service()
export class GraficasApi {


private http= inject(HttpClient);
private url = `${environment.apiURL}/Graficas`;

carrosPorMarca() : Observable<GraficaMarca[]>{
  return this.http.get<GraficaMarca[]>(`${this.url}/CarrosPorMarca`);
}
carrosPorTipo() : Observable<GraficaTipo>{
  return this.http.get<GraficaTipo>(`${this.url}/CarrosPorTipo`);
}
carrosPorSucursal() : Observable<GraficaSucursal[]>{
  return this.http.get<GraficaSucursal[]>(`${this.url}/CarrosPorSucursal`);
}
}
