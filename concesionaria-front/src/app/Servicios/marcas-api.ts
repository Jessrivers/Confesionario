import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { Marca } from '../modelos/marca';

@Service()
export class MarcasApi {
  private http = inject(HttpClient);
  private url = `${environment.apiURL}/Marcas`;

  listar(): Observable<Marca[]> {
    return this.http.get<Marca[]>(this.url);
  }
}