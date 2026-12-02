import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CarrosApi } from '../../Servicios/carros-api';
import { Carro } from '../../modelos/carro';
import { mensajeError } from '../../Utils/errores';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-carros',
  styleUrl: './carros.css',
  templateUrl: './carros.html',
})
export class Carros implements OnInit {
  private servicioCarros = inject(CarrosApi);
  carros = signal<Carro[]>([]);
  busqueda = signal('');
  error = signal('');

  carrosFiltrados = computed(() =>
    this.carros().filter(c => c.modelo.toLowerCase().includes(this.busqueda().toLowerCase()))
  );

  ngOnInit(): void {
    this.cargarCarros();
  }

  cargarCarros(): void {
    this.servicioCarros.listar().subscribe({
      next: datos => {
        this.carros.set(datos);
        this.error.set('');
      },
      error: (e: HttpErrorResponse) => this.error.set(mensajeError(e))
    });
  }

  verDetalle(carro: Carro): void {
    sessionStorage.setItem("carroSeleccionado", JSON.stringify(carro));
  }
}
