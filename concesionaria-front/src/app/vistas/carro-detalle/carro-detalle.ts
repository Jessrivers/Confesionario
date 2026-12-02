import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CarrosApi } from '../../Servicios/carros-api';
import { PagosApi } from '../../Servicios/pagos-api';
import { Carro } from '../../modelos/carro';
import { mensajeError } from '../../Utils/errores';

@Component({
  imports: [RouterLink, CurrencyPipe],
  selector: 'app-carro-detalle',
  styleUrl: './carro-detalle.css',
  templateUrl: './carro-detalle.html',
})
export class CarroDetalle implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private servicioCarros = inject(CarrosApi);
  private servicioPagos = inject(PagosApi);

  carro = signal<Carro | null>(null);
  cargando = signal(false);
  error = signal('');
  pagando = signal(false);
  imagenRota = signal(false);

  ngOnInit(): void {
    const idRuta = this.route.snapshot.paramMap.get('id');
    const guardado = sessionStorage.getItem('carroSeleccionado');

    if (guardado) {
      const parseado = JSON.parse(guardado) as Carro;
      if (!idRuta || parseado.noSerie === idRuta) {
        this.imagenRota.set(false);
        this.carro.set(parseado);
        return;
      }
    }

    if (idRuta) {
      this.cargarPorSerie(idRuta);
    }
  }

  private cargarPorSerie(noSerie: string): void {
    this.cargando.set(true);
    this.error.set('');
    this.imagenRota.set(false);

    this.servicioCarros.obtenerPorSerie(noSerie).subscribe({
      next: (datos) => {
        this.carro.set(datos);
        sessionStorage.setItem('carroSeleccionado', JSON.stringify(datos));
        this.cargando.set(false);
      },
      error: (e: HttpErrorResponse) => {
        this.error.set(mensajeError(e));
        this.cargando.set(false);
      },
    });
  }

  solicitarCotizacion(): void {
    const actual = this.carro();
    if (!actual) return;
    sessionStorage.setItem('carroSeleccionado', JSON.stringify(actual));
    this.router.navigate(['/cotizaciones']);
  }

  comprar(): void {
    const actual = this.carro();
    if (!actual) return;

    const usuario = JSON.parse(localStorage.getItem('usuario') ?? 'null');
    if (!usuario?.noCliente) {
      this.error.set('Inicia sesión como cliente para comprar.');
      return;
    }

    this.error.set('');
    this.pagando.set(true);

    this.servicioPagos.crearSesion(actual.noSerie, usuario.noCliente).subscribe({
      next: (datos) => {
        window.location.href = datos.url;
      },
      error: (e: HttpErrorResponse) => {
        this.error.set(mensajeError(e));
        this.pagando.set(false);
      },
    });
  }
}