import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';


@Service()
export class PagosApi {

    private http = inject(HttpClient);
    private url = `${environment.apiURL}/pagos`;

    crearSesion(noSerie: string, noCliente: string): Observable<{ url: string }> {
        return this.http.post<{ url: string }>(`${this.url}/CrearSesion`, { noSerie, noCliente });
    }

    confirmar(sessionId: string): Observable<any> {
        return this.http.post(`${this.url}/Confirmar?sessionId=${sessionId}`, null);
    }
}
