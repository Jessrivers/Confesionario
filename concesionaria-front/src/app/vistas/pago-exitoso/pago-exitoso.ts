import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PagosApi } from '../../Servicios/pagos-api';
import { Venta } from '../../modelos/venta';
import { mensajeError } from '../../Utils/errores';

@Component({
  imports: [RouterLink, CurrencyPipe],
  selector: 'app-pago-exitoso',
  templateUrl: './pago-exitoso.html',
})
export class PagoExitoso implements OnInit {
  private servicioPagos = inject(PagosApi);
  private ruta = inject(ActivatedRoute);

  venta = signal<Venta | null>(null);
  error = signal('');

  ngOnInit(): void {
    const sessionId = this.ruta.snapshot.queryParamMap.get('session_id');
    if (!sessionId) {
      this.error.set('No llegó la sesión de pago.');
      return;
    }

    this.servicioPagos.confirmar(sessionId).subscribe({
      next: (datos) => this.venta.set(datos as Venta),
      error: (e: HttpErrorResponse) => this.error.set(mensajeError(e)),
    });
  }
}