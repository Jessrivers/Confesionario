import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';
import { Credenciales } from '../modelos/credenciales';
import { Usuario } from '../modelos/usuario';

@Service()
export class AuthApi {

  private http = inject(HttpClient);
  private url = `${environment.apiURL}/Auth`;
  usuario = signal(JSON.parse(localStorage.getItem("usuario") || "null"));

  login(datos : Credenciales) : Observable<Usuario>{
    return this.http.post<Usuario>(`${this.url}/Login`, datos);
  }

  registro(datos : Credenciales) : Observable<Usuario>{
    return this.http.post<Usuario>(`${this.url}/Registro`, datos);
  }
}