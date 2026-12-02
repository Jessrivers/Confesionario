import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Marca } from '../modelos/marca';

@Injectable({
  providedIn: 'root',
})
export class MarcasApi {
  private http = inject(HttpClient);
  private url = `${environment.apiURL}/Marcas`;

  listar(): Observable<Marca[]> {
    return this.http.get<Marca[]>(this.url);
  }
}