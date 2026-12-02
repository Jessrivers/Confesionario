import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Credenciales } from '../modelos/credenciales';
import { Usuario } from '../modelos/usuario';

@Injectable({
  providedIn: 'root',
})
export class AuthApi {
  private http = inject(HttpClient);
  private url = `${environment.apiURL}/Auth`;

  login(datos: Credenciales): Observable<Usuario> {
    return this.http.post<Usuario>(`${this.url}/Login`, datos);
  }

  registro(datos: Credenciales): Observable<Usuario> {
    return this.http.post<Usuario>(`${this.url}/Registro`, datos);
  }
}