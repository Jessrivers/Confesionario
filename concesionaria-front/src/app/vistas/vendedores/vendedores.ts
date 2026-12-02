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
  error = signal('');

  ngOnInit(): void {
    this.cargarVendedores();
  }

  cargarVendedores(): void {
    this.servicioVendedores.listar().subscribe({
      next: datos => {
        this.vendedores.set(datos);
        this.error.set('');
      },
      error: (e : HttpErrorResponse) => this.error.set(mensajeError(e))
    });
  }
}
