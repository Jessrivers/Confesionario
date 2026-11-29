import { Component, afterNextRender, signal } from '@angular/core';

declare const L: any;

@Component({
  selector: 'app-ubicacion',
  imports: [],
  templateUrl: './ubicacion.html',
  styleUrl: './ubicacion.css',
})
export class Ubicacion {
  coordenadas = signal<[number, number][]>([]);
  mensaje = signal('Haz clic en el mapa para marcar hasta 3 puntos de referencia o zona de cobertura.');

  private map: any;
  private capas: any[] = [];

  constructor() {
    afterNextRender(() => {
      this.iniciarMapa();
    });
  }

  private iniciarMapa(): void {
    const latInicial = 19.883412149472992;
    const lngInicial = -97.39324904386298;

    this.map = L.map('map').setView([latInicial, lngInicial], 15);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(this.map);

    const marcadorSucursal = L.marker([latInicial, lngInicial]).addTo(this.map);
    marcadorSucursal.bindPopup('<b>Concesionaria</b><br>Sucursal Principal').openPopup();

    this.map.on('click', (e: any) => {
      const puntosActuales = this.coordenadas();
      if (puntosActuales.length < 3) {
        const nuevoPunto: [number, number] = [e.latlng.lat, e.latlng.lng];
        const marker = L.marker(nuevoPunto).addTo(this.map);
        this.capas.push(marker);

        const listaActualizada = [...puntosActuales, nuevoPunto];
        this.coordenadas.set(listaActualizada);

        if (listaActualizada.length === 3) {
          const polygon = L.polygon(listaActualizada).addTo(this.map);
          this.capas.push(polygon);
          this.mensaje.set('Zona delimitada con 3 puntos.');
        } else {
          this.mensaje.set(`Punto ${listaActualizada.length} de 3 agregado.`);
        }
      }
    });
  }

  limpiarPuntos(): void {
    for (const capa of this.capas) {
      this.map.removeLayer(capa);
    }
    this.capas = [];
    this.coordenadas.set([]);
    this.mensaje.set('Puntos eliminados. Haz clic en el mapa para marcar nuevamente.');
  }
}