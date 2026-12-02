import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';


@Service()
export class AsistenteApi {

    private http = inject(HttpClient);
    private url = `${environment.apiURL}/asistente`;

    recomendar(mensaje: string): Observable<{ respuesta: string }> {
        return this.http.post<{ respuesta: string }>(`${this.url}/Recomendar`, { mensaje });
    }
}
