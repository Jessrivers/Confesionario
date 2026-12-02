import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { SucursalesApi } from '../../Servicios/sucursales-api';
import { Sucursal } from '../../modelos/sucursal';
import { mensajeError } from '../../Utils/errores';
import * as L from 'leaflet';
import * as signalR from '@microsoft/signalr';

@Component({
  selector: 'app-ubicacion',
  imports: [],
  templateUrl: './ubicacion.html',
  styleUrl: './ubicacion.css',
})
export class Ubicacion implements OnInit{
  private servicioSucursales = inject(SucursalesApi);

  sucursales = signal<Sucursal[]>([]);
  error = signal('');
  ultimaUbicacion = signal('');

  private map: L.Map | null = null;
  private conexion = new signalR.HubConnectionBuilder()
    .withUrl('http://localhost:5169/SocketUbicacion')
    .withAutomaticReconnect()
    .build();

  ngOnInit(): void {
    this.cargarSucursales();
    this.mostrarUltimaUbicacion();

    this.conexion
      .start()
      .then(() => console.log('Conexión correcta'))
      .catch(() => console.log('Error de conexión'));

    this.conexion.on('RecibirUbicacion', (lat: number, lng: number) => {
      if (!this.map) return;
      const marker = L.marker([lat, lng]).addTo(this.map);
      marker.bindPopup('Ubicación en vivo');
    });
  }

  cargarSucursales(): void {
    this.servicioSucursales.listar().subscribe({
      next: (datos) => {
        this.sucursales.set(datos);
        this.error.set('');

        if (!this.map) {
          this.map = L.map('map').setView([19.88365967800855, -97.39326636285888], 13);
          L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
          }).addTo(this.map);
        }

        const guardada = sessionStorage.getItem('sucursalSeleccionada');
        if (guardada) {
          const seleccionada: Sucursal = JSON.parse(guardada);
          this.map.setView([seleccionada.latitud, seleccionada.longitud], 15);
        }

        datos.forEach((sucursal) => {
          if (!this.map) return;
          const marker = L.marker([sucursal.latitud, sucursal.longitud]).addTo(this.map);
          marker.bindPopup(sucursal.nombre);
        });
      },
      error: (e: HttpErrorResponse) => this.error.set(mensajeError(e)),
    });
  }

  seleccionarSucursal(sucursal: Sucursal): void {
    this.map?.setView([sucursal.latitud, sucursal.longitud], 15);
    sessionStorage.setItem('sucursalSeleccionada', JSON.stringify(sucursal));
  }

  obtenerUbicacion(): void {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (p) => this.geoSuccess(p),
        (e) => this.geoError(e)
      );
    } else {
      alert('Navegador no compatible');
    }
  }

  geoSuccess(posicion: GeolocationPosition): void {
    const lat = posicion.coords.latitude;
    const lng = posicion.coords.longitude;

    if (this.map) {
      const marker = L.marker([lat, lng]).addTo(this.map);
      marker.bindPopup('Aquí estás').openPopup();
    }

    localStorage.setItem('ultimaUbicacion', JSON.stringify({ lat, lng }));
    this.mostrarUltimaUbicacion();
    this.conexion.invoke('CompartirUbicacion', lat, lng).catch(() => {});
  }

  geoError(e: GeolocationPositionError): void {
    switch (e.code) {
      case e.PERMISSION_DENIED:
        this.error.set('Sin permiso de ubicación.');
        break;
      case e.POSITION_UNAVAILABLE:
        this.error.set('Ubicación no disponible.');
        break;
      case e.TIMEOUT:
        this.error.set('Tiempo de espera agotado.');
        break;
    }
  }

  mostrarUltimaUbicacion(): void {
    const guardada = localStorage.getItem('ultimaUbicacion');
    if (guardada) {
      const ubicacion = JSON.parse(guardada);
      this.ultimaUbicacion.set(`${ubicacion.lat}, ${ubicacion.lng}`);
    }
  }
}