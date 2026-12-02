import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PagosApi } from '../../Servicios/pagos-api';
import { CarrosApi } from '../../Servicios/carros-api';
import { Carro } from '../../modelos/carro';
import { mensajeError } from '../../Utils/errores';

@Component({
  imports: [RouterLink],
  selector: 'app-carro-detalle',
  styleUrl: './carro-detalle.css',
  templateUrl: './carro-detalle.html',
})
export class CarroDetalle implements OnInit {
  private servicioPagos = inject(PagosApi);
  private servicioCarros = inject(CarrosApi);
  private ruta = inject(ActivatedRoute);
  carro = signal<Carro | null>(null);
  error = signal('');
  pagando = signal(false);

  ngOnInit(): void {
    const noSerie = this.ruta.snapshot.paramMap.get('id')!;
    this.servicioCarros.buscar(noSerie).subscribe({
      next: datos => this.carro.set(datos),
      error: (e: HttpErrorResponse) => this.error.set(mensajeError(e))
    });
  }

  comprar(): void {
    const noSerie = this.ruta.snapshot.paramMap.get('id')!;
    const usuario = JSON.parse(localStorage.getItem('usuario') ?? 'null');
    if (!usuario?.noCliente) {
      this.error.set('Inicia sesión como cliente para comprar');
      return;
    }

    this.pagando.set(true);
    this.servicioPagos.crearSesion(noSerie, usuario.noCliente).subscribe({
      next: datos => window.location.href = datos.url, 
      error: (e: HttpErrorResponse) => {
        this.error.set(mensajeError(e));
        this.pagando.set(false);
      }
    });
  }
}
