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
  cargando = signal(false);
  error = signal('');

  ngOnInit(): void {
    this.cargarMarcas();
  }

  cargarMarcas(): void {
    this.cargando.set(true);
    this.error.set('');

    this.servicioMarcas.listar().subscribe({
      next: (datos) => {
        this.marcas.set(datos);
        this.cargando.set(false);
      },
      error: (e: HttpErrorResponse) => {
        this.error.set(mensajeError(e));
        this.cargando.set(false);
      },
    });
  }
}