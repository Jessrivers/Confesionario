import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { ClientesApi } from '../../Servicios/clientes-api';
import { Cliente } from '../../modelos/cliente';
import { mensajeError } from '../../Utils/errores';

@Component({
  imports: [],
  selector: 'app-clientes',
  styleUrl: './clientes.css',
  templateUrl: './clientes.html',
})
export class Clientes implements OnInit {
  private servicioClientes = inject(ClientesApi);
  clientes = signal<Cliente[]>([]);
  error = signal('');

  ngOnInit(): void {
    this.cargarClientes();
  }

  cargarClientes(): void {
    this.servicioClientes.listar().subscribe({
      next: datos => {
        this.clientes.set(datos);
        this.error.set('');
      },
      error: (e : HttpErrorResponse) => this.error.set(mensajeError(e))
    });
  }
}
