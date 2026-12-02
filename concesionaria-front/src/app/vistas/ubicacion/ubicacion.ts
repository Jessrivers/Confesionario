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
  error=signal('');
  ultimaUbicacion = signal('');
  visitas = signal('');
  private map: any;
  private conexion = new signalR.HubConnectionBuilder()
  .withUrl("http://localhost:5169/SocketUbicacion")
  .withAutomaticReconnect()
  .build()
  ngOnInit(): void {
    this.cargarSucursales();
    this.mostrarUltimaUbicacion();
    this.conexion.start()
      .then(() => console.log("Conexión correcta"))
      .catch(e => console.log("Error de conexion"));

    this.conexion.on("RecibirUbicacion", (lat: number, lng: number) => {
      const marker = L.marker([lat, lng]).addTo(this.map);
      marker.bindPopup("Ubicación en vivo");
    });
  }
  
cargarSucursales(): void{
  this.servicioSucursales.listar().subscribe({
    next: datos =>{
      this.sucursales.set(datos);
      this.error.set('');
      this.map= L.map('map').setView([19.88365967800855, -97.39326636285888], 13)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19
      })
      .addTo(this.map);
      datos.forEach(sucursal =>{
        const guardar = sessionStorage.getItem("sucursalSeleccionada");
        if(guardar){
          const sucursal = JSON.parse(guardar);
          this.map.setView([sucursal.latitud, sucursal.longitud],15)
        }
        const marker = L.marker([sucursal.latitud, sucursal.longitud]).addTo(this.map);
        marker.bindPopup(sucursal.nombre)
      })
    },
    error: (e : HttpErrorResponse)=> this.error.set(mensajeError(e))
  })
}
seleccionarSucursal(sucursal: Sucursal):void{
  this.map.setView([sucursal.latitud,sucursal.longitud],15)
  sessionStorage.setItem("sucursalSeleccionada", JSON.stringify(sucursal));
}
obtenerUbicacion(): void {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(p => this.geoSuccess(p), e => this.geoError(e));
  } else {
    alert("Navegador no compatible");
  }
}

geoSuccess(posicion: GeolocationPosition): void {
    const lat = posicion.coords.latitude;
  const lng = posicion.coords.longitude;
  const marker = L.marker([lat, lng]).addTo(this.map);
  marker.bindPopup("Aquí estás").openPopup();
  localStorage.setItem("ultimaUbicacion", JSON.stringify({ lat: lat, lng: lng }));
  this.mostrarUltimaUbicacion();
  this.conexion.invoke("CompartirUbicacion", lat, lng)
}

geoError(e: GeolocationPositionError): void {
  switch (e.code) {
    case e.PERMISSION_DENIED:
      this.error.set("Sin Permiso");
      break;
    case e.POSITION_UNAVAILABLE:
      this.error.set("Sin Servicio");
      break;
    case e.TIMEOUT:
      this.error.set("Tiemp");
      break;
  }
}

mostrarUltimaUbicacion(): void {
  const guardada = localStorage.getItem("ultimaUbicacion");
  if (guardada) {
    const ubicacion = JSON.parse(guardada);
    this.ultimaUbicacion.set(ubicacion.lat + ", " + ubicacion.lng);
  }
}
}
