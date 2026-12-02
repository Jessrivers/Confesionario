import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { MarcasApi } from '../../Servicios/marcas-api';
import { Marca } from '../../modelos/marca';
import { mensajeError } from '../../Utils/errores';

@Component({
  imports: [],
  selector: 'app-marcas',
  styleUrl: './marcas.css',
  templateUrl: './marcas.html',
})
export class Marcas implements OnInit {
  private servicioMarcas = inject(MarcasApi);
  marcas = signal<Marca[]>([]);
  error = signal('');

  ngOnInit(): void {
    this.cargarMarcas();
  }

  cargarMarcas(): void {
    this.servicioMarcas.listar().subscribe({
      next: datos => {
        this.marcas.set(datos);
        this.error.set('');
      },
      error: (e : HttpErrorResponse) => this.error.set(mensajeError(e))
    });
  }
}
