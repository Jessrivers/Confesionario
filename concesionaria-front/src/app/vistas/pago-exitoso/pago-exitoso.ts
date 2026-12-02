import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PagosApi } from '../../Servicios/pagos-api';
import { mensajeError } from '../../Utils/errores';

@Component({
  imports: [RouterLink],
  selector: 'app-pago-exitoso',
  templateUrl: './pago-exitoso.html',
})
export class PagoExitoso implements OnInit {
  private servicioPagos = inject(PagosApi);
  private ruta = inject(ActivatedRoute);
  venta = signal<any>(null);
  error = signal('');

  ngOnInit(): void {
    const sessionId = this.ruta.snapshot.queryParamMap.get('session_id');
    if (!sessionId) {
      this.error.set('No llegó la sesión de pago');
      return;
    }
    this.servicioPagos.confirmar(sessionId).subscribe({
      next: datos => this.venta.set(datos),
      error: (e: HttpErrorResponse) => this.error.set(mensajeError(e))
    });
  }
}
