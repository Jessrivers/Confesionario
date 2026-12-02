import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';
import { Carro } from '../modelos/carro';


@Service()
export class CarrosApi {

    private http = inject(HttpClient);
    private url = `${environment.apiURL}/carros`;

    listar(): Observable<Carro[]> {
        return this.http.get<Carro[]>(`${this.url}/Catalogo`);
    }

    buscar(ns: string): Observable<Carro> {
        return this.http.get<Carro>(`${this.url}/CarroPorNS?ns=${ns}`);
    }
}
