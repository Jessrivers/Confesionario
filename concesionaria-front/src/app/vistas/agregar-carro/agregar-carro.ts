import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CarrosApi } from '../../Servicios/carros-api';
import { MarcasApi } from '../../Servicios/marcas-api';
import { SucursalesApi } from '../../Servicios/sucursales-api';
import { Carro } from '../../modelos/carro';
import { Marca } from '../../modelos/marca';
import { Sucursal } from '../../modelos/sucursal';
import { mensajeError } from '../../Utils/errores';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-agregar-carro',
  styleUrl: './agregar-carro.css',
  templateUrl: './agregar-carro.html',
})
export class AgregarCarro implements OnInit {
  private servicioCarros = inject(CarrosApi);
  private servicioMarcas = inject(MarcasApi);
  private servicioSucursales = inject(SucursalesApi);
  private fb = inject(NonNullableFormBuilder);

  marcas = signal<Marca[]>([]);
  sucursales = signal<Sucursal[]>([]);
  error = signal('');
  mensaje = signal('');
  carros = signal<Carro[]>([]);
  editando = signal<Carro | null>(null);

  form = this.fb.group({
    noSerie: ['', [Validators.required, Validators.maxLength(10)]],
    modelo: ['', [Validators.required, Validators.maxLength(100)]],
    idMarca: [0, [Validators.required, Validators.min(1)]],
    idSucursal: [0, [Validators.required, Validators.min(1)]],
    tipo: ['Carro', [Validators.required]],
    anio: [2025, [Validators.required]],
    precio: [0, [Validators.required, Validators.min(1)]],
    cilindros: [4, [Validators.required]],
    transmision: ['Automática', [Validators.required]],
    color: [''],
    imagen: [''],
  });

  ngOnInit(): void {
    this.cargarMarcas();
    this.cargarSucursales();
    this.cargarCarros();
  }

  cargarMarcas(): void {
    this.servicioMarcas.listar().subscribe({
      next: datos => this.marcas.set(datos),
      error: (e : HttpErrorResponse) => this.error.set(mensajeError(e))
    });
  }

  cargarSucursales(): void {
    this.servicioSucursales.listar().subscribe({
      next: datos => this.sucursales.set(datos),
      error: (e : HttpErrorResponse) => this.error.set(mensajeError(e))
    });
  }

  guardar(): void {
    if (this.form.invalid)
      return;
    const datos = this.form.getRawValue();
    const carro : Carro = { ...datos, color: datos.color || null, imagen: datos.imagen || null };
    const actual = this.editando();

    if (actual) {
      this.servicioCarros.actualizar(actual.noSerie, carro).subscribe({
        next: () => {
          this.mensaje.set("Carro actualizado");
          this.error.set('');
          this.cancelar();
          this.cargarCarros();
        },
        error: (e : HttpErrorResponse) => this.error.set(mensajeError(e))
      });
    } else {
      this.servicioCarros.crear(carro).subscribe({
        next: () => {
          this.mensaje.set("Carro agregado");
          this.error.set('');
          this.form.reset();
          this.cargarCarros();
        },
        error: (e : HttpErrorResponse) => this.error.set(mensajeError(e))
      });
    }
  }
    cargarCarros(): void {
    this.servicioCarros.listar().subscribe({
      next: datos => this.carros.set(datos),
      error: (e : HttpErrorResponse) => this.error.set(mensajeError(e))
    });
  }

  editar(carro : Carro): void {
    this.editando.set(carro);
    this.form.setValue({
      noSerie: carro.noSerie,
      modelo: carro.modelo,
      idMarca: carro.idMarca,
      idSucursal: carro.idSucursal,
      tipo: carro.tipo,
      anio: carro.anio,
      precio: carro.precio,
      cilindros: carro.cilindros || 4,
      transmision: carro.transmision || 'Automática',
      color: carro.color || '',
      imagen: carro.imagen || ''
    });
  }

  cancelar(): void {
    this.editando.set(null);
    this.form.reset();
  }

  eliminar(ns : string): void {
    this.servicioCarros.eliminar(ns).subscribe({
      next: () => this.cargarCarros(),
      error: (e : HttpErrorResponse) => this.error.set(mensajeError(e))
    });
  }
}