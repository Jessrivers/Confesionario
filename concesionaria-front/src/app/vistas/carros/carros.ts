import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CarrosApi } from '../../Servicios/carros-api';
import { MarcasApi } from '../../Servicios/marcas-api';
import { Carro } from '../../modelos/carro';
import { mensajeError } from '../../Utils/errores';

interface MarcaItem {
  id: number;
  clave?: string;
  nombreMarca: string;
  logo?: string | null;
}

@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-carros',
  styleUrl: './carros.css',
  templateUrl: './carros.html',
})
export class Carros implements OnInit {
  private servicioCarros = inject(CarrosApi);
  private servicioMarcas = inject(MarcasApi);

  carros = signal<Carro[]>([]);
  marcas = signal<MarcaItem[]>([]);
  marcaSeleccionada = signal<number | null>(null);
  logosRotos = signal<Record<number, boolean>>({});
  cargando = signal(false);
  error = signal('');

  carrosFiltrados = computed(() => {
    const idMarca = this.marcaSeleccionada();
    const lista = this.carros();
    if (idMarca === null) return lista;
    return lista.filter((c) => Number(c.idMarca) === Number(idMarca));
  });

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.cargando.set(true);
    this.error.set('');

    this.servicioMarcas.listar().subscribe({
      next: (datos: MarcaItem[]) => this.marcas.set(datos),
      error: (e: HttpErrorResponse) => this.error.set(mensajeError(e)),
    });

    this.servicioCarros.listar().subscribe({
      next: (datos: Carro[]) => {
        this.carros.set(datos);
        this.cargando.set(false);
      },
      error: (e: HttpErrorResponse) => {
        this.error.set(mensajeError(e));
        this.cargando.set(false);
      },
    });
  }

  seleccionarMarca(idMarca: number | null): void {
    if (idMarca === null) {
      this.marcaSeleccionada.set(null);
      return;
    }
    this.marcaSeleccionada.set(Number(idMarca));
  }

  marcarLogoRoto(idMarca: number): void {
    this.logosRotos.update((actual) => ({ ...actual, [idMarca]: true }));
  }

  guardarCarro(carro: Carro): void {
    sessionStorage.setItem('carroSeleccionado', JSON.stringify(carro));
  }
}