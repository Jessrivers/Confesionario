import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthApi } from '../../Servicios/auth-api';
import { RouterLink } from '@angular/router';
import { mensajeError } from '../../Utils/errores';

@Component({
    imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private servicioAuth = inject(AuthApi);
  private fb = inject(NonNullableFormBuilder);

  error = signal('');
  mensaje = signal('');

  form = this.fb.group({
    correo: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  entrar(): void {
    if (this.form.invalid) {
      this.error.set("Escribe un correo válido y una contraseña de mínimo 8 caracteres");
      return;
    }
    const datos = this.form.getRawValue();
    this.servicioAuth.login(datos).subscribe({
      next: usuario => {
        localStorage.setItem("usuario", JSON.stringify(usuario));
        this.servicioAuth.usuario.set(usuario);
        this.mensaje.set("Sesión iniciada");
      },
      error: (e : HttpErrorResponse) => this.error.set(mensajeError(e))
    })
  }

  registrarme(): void {
    if (this.form.invalid) {
      this.error.set("Escribe un correo válido y una contraseña de mínimo 8 caracteres");
      return;
    }
    const datos = this.form.getRawValue();
    this.servicioAuth.registro(datos).subscribe({
      next: usuario => {
        localStorage.setItem("usuario", JSON.stringify(usuario));
        this.servicioAuth.usuario.set(usuario);
        this.mensaje.set("Sesión iniciada");
      },
      error: (e : HttpErrorResponse) => this.error.set(mensajeError(e))
    })
  }
}