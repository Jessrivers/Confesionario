import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { PagosApi } from '../../Servicios/pagos-api';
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
  carro = signal<Carro | null>(null);
  error = signal('');
  pagando = signal(false);

  ngOnInit(): void {
    const guardado = sessionStorage.getItem("carroSeleccionado");
    if (guardado) {
      this.carro.set(JSON.parse(guardado));
    }
  }

  comprar(): void {
    const noSerie = this.carro()!.noSerie;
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
