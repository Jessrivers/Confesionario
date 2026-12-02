import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Chart } from 'chart.js/auto';
import { GraficasApi } from '../../Servicios/graficas-api';
import { mensajeError } from '../../Utils/errores';

@Component({
  imports: [],
  selector: 'app-estadisticas',
  styleUrl: './estadisticas.css',
  templateUrl: './estadisticas.html',
})
export class Estadisticas implements OnInit {
  private servicioGraficas = inject(GraficasApi);
  error = signal('');

  ngOnInit(): void {
    this.cargarMarcas();
    this.cargarTipos();
    this.cargarSucursales();
  }

  cargarMarcas(): void {
    this.servicioGraficas.carrosPorMarca().subscribe({
      next: datos => {
        const labels: string[] = [];
        const valores: number[] = [];
        datos.forEach(d => {
          labels.push(d.nombreMarca);
          valores.push(d.total);
        });
        new Chart('graficaMarcas', {
          type: 'bar',
          data: {
            labels: labels,
            datasets: [{ label: 'Carros por marca', data: valores, borderWidth: 1 }]
          },
          options: { scales: { x: { ticks: { maxRotation: 0, minRotation: 0, autoSkip: false } }, y: { beginAtZero: true } } }
        });
      },
      error: (e : HttpErrorResponse) => this.error.set(mensajeError(e))
    });
  }

  cargarTipos(): void {
    this.servicioGraficas.carrosPorTipo().subscribe({
      next: datos => {
        new Chart('graficaTipos', {
          type: 'pie',
          data: {
            labels: ['Carros', 'Camionetas'],
            datasets: [{ label: 'Cantidad', data: [datos.carros, datos.camionetas], borderWidth: 1 }]
          }
        });
      },
      error: (e : HttpErrorResponse) => this.error.set(mensajeError(e))
    });
  }

  cargarSucursales(): void {
    this.servicioGraficas.carrosPorSucursal().subscribe({
      next: datos => {
        const labels: string[] = [];
        const valores: number[] = [];
        datos.forEach(d => {
          labels.push(d.nombre);
          valores.push(d.total);
        });
        new Chart('graficaSucursales', {
          type: 'bar',
          data: {
            labels: labels,
            datasets: [{ label: 'Carros por sucursal', data: valores, borderWidth: 1 }]
          },
          options: { scales: { x: { ticks: { maxRotation: 0, minRotation: 0, autoSkip: false } }, y: { beginAtZero: true } } }
        });
      },
      error: (e : HttpErrorResponse) => this.error.set(mensajeError(e))
    });
  }
}
