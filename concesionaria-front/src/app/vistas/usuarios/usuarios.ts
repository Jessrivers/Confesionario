import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthApi } from '../../Servicios/auth-api';
import { Cuenta } from '../../modelos/cuenta';
import { mensajeError } from '../../Utils/errores';

@Component({
  imports: [],
  selector: 'app-usuarios',
  styleUrl: './usuarios.css',
  templateUrl: './usuarios.html',
})
export class Usuarios implements OnInit {
  private servicioAuth = inject(AuthApi);

  cuentas = signal<Cuenta[]>([]);
  error = signal<string | null>(null);
  usuario = JSON.parse(localStorage.getItem("usuario") || "null");

  ngOnInit(): void {
    this.cargarCuentas();
  }

  cargarCuentas(): void {
    this.servicioAuth.listarCuentas().subscribe({
      next: (datos) => {
        this.cuentas.set(datos);
        this.error.set(null);
      },
      error: (e: HttpErrorResponse) => this.error.set(mensajeError(e)),
    });
  }

  cambiarRol(cuenta: Cuenta): void {
    let nuevoRol = 'Admin';
    if (cuenta.rol === 'Admin') {
      nuevoRol = 'Cliente';
    }

    this.servicioAuth.cambiarRol(cuenta.id, nuevoRol).subscribe({
      next: () => this.cargarCuentas(),
      error: (e: HttpErrorResponse) => this.error.set(mensajeError(e)),
    });
  }
}
