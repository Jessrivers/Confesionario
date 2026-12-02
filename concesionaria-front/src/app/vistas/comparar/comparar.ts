import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CarrosApi } from '../../Servicios/carros-api';
import { Carro } from '../../modelos/carro';
import { mensajeError } from '../../Utils/errores';

@Component({
  imports: [FormsModule, CurrencyPipe],
  selector: 'app-comparar',
  styleUrl: './comparar.css',
  templateUrl: './comparar.html',
})
export class Comparar implements OnInit {
  private servicioCarros = inject(CarrosApi);

  carros = signal<Carro[]>([]);
  serieUno = signal('');
  serieDos = signal('');
  error = signal('');

  carroUno = computed(() => this.carros().find((c) => c.noSerie === this.serieUno()) ?? null);
  carroDos = computed(() => this.carros().find((c) => c.noSerie === this.serieDos()) ?? null);

  ngOnInit(): void {
    this.servicioCarros.listar().subscribe({
      next: (datos) => {
        this.carros.set(datos);
        this.error.set('');
      },
      error: (e: HttpErrorResponse) => this.error.set(mensajeError(e)),
    });
  }
}