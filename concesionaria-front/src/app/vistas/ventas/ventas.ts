import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { VentasApi } from '../../Servicios/ventas-api';
import { Venta } from '../../modelos/venta';
import { mensajeError } from '../../Utils/errores';

@Component({
  imports: [CurrencyPipe, DatePipe],
  selector: 'app-ventas',
  styleUrl: './ventas.css',
  templateUrl: './ventas.html',
})
export class Ventas implements OnInit {
  private servicioVentas = inject(VentasApi);

  ventas = signal<Venta[]>([]);
  cargando = signal(false);
  error = signal('');

  ngOnInit(): void {
    this.cargarVentas();
  }

  cargarVentas(): void {
    this.cargando.set(true);
    this.error.set('');

    this.servicioVentas.listar().subscribe({
      next: (datos) => {
        this.ventas.set(datos);
        this.cargando.set(false);
      },
      error: (e: HttpErrorResponse) => {
        this.error.set(mensajeError(e));
        this.cargando.set(false);
      },
    });
  }
}