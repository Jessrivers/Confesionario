import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { VendedoresApi } from '../../Servicios/vendedores-api';
import { Vendedor } from '../../modelos/vendedor';
import { mensajeError } from '../../Utils/errores';

@Component({
  imports: [],
  selector: 'app-vendedores',
  styleUrl: './vendedores.css',
  templateUrl: './vendedores.html',
})
export class Vendedores implements OnInit {
  private servicioVendedores = inject(VendedoresApi);

  vendedores = signal<Vendedor[]>([]);
  cargando = signal(false);
  error = signal('');

  ngOnInit(): void {
    this.cargarVendedores();
  }

  cargarVendedores(): void {
    this.cargando.set(true);
    this.error.set('');

    this.servicioVendedores.listar().subscribe({
      next: (datos) => {
        this.vendedores.set(datos);
        this.cargando.set(false);
      },
      error: (e: HttpErrorResponse) => {
        this.error.set(mensajeError(e));
        this.cargando.set(false);
      },
    });
  }
}