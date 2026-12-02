import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface SolicitudCotizacion {
  id: number;
  carro: string;
  estado: string;
}

@Component({
  imports: [FormsModule],
  selector: 'app-cotizaciones',
  styleUrl: './cotizaciones.css',
  templateUrl: './cotizaciones.html',
})
export class Cotizaciones {
  modeloCotizar = '';
  solicitudes = signal<SolicitudCotizacion[]>([
    { id: 1, carro: 'Sedán Ejemplo', estado: 'Pendiente' },
  ]);

  guardarSolicitud(): void {
    const texto = this.modeloCotizar.trim();
    if (!texto) return;

    const actual = this.solicitudes();
    const siguienteId = actual.length > 0 ? Math.max(...actual.map((s) => s.id)) + 1 : 1;

    this.solicitudes.set([...actual, { id: siguienteId, carro: texto, estado: 'Pendiente' }]);
    this.modeloCotizar = '';
  }
}