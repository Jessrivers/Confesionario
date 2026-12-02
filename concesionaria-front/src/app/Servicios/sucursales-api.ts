import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';
import { Sucursal } from '../modelos/sucursal';


@Service()
export class SucursalesApi {

    private http= inject(HttpClient);
    private url = `${environment.apiURL}/sucursales`;

    listar() : Observable<Sucursal[]>{
        return this.http.get<Sucursal[]>(this.url);
    }
}
