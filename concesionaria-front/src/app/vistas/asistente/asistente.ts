import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { AsistenteApi } from '../../Servicios/asistente-api';
import { mensajeError } from '../../Utils/errores';

@Component({
  imports: [FormsModule],
  selector: 'app-asistente',
  styleUrl: './asistente.css',
  templateUrl: './asistente.html',
})
export class Asistente {
  private servicioAsistente = inject(AsistenteApi);

  mensaje = '';
  respuesta = signal('');
  error = signal('');
  pensando = signal(false);

  preguntar(): void {
    if (!this.mensaje.trim()) return;

    this.pensando.set(true);
    this.error.set('');
    this.respuesta.set('');

    this.servicioAsistente.recomendar(this.mensaje).subscribe({
      next: (datos) => {
        this.respuesta.set(datos.respuesta);
        this.pensando.set(false);
      },
      error: (e: HttpErrorResponse) => {
        this.error.set(mensajeError(e));
        this.pensando.set(false);
      },
    });
  }
}