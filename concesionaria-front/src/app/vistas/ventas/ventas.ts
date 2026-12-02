import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { VentasApi } from '../../Servicios/ventas-api';
import { Venta } from '../../modelos/venta';
import { mensajeError } from '../../Utils/errores';

@Component({
  imports: [],
  selector: 'app-ventas',
  styleUrl: './ventas.css',
  templateUrl: './ventas.html',
})
export class Ventas implements OnInit {
  private servicioVentas = inject(VentasApi);
  ventas = signal<Venta[]>([]);
  error = signal('');

  ngOnInit(): void {
    this.cargarVentas();
  }

  cargarVentas(): void {
    this.servicioVentas.listar().subscribe({
      next: datos => {
        this.ventas.set(datos);
        this.error.set('');
      },
      error: (e : HttpErrorResponse) => this.error.set(mensajeError(e))
    });
  }
}
