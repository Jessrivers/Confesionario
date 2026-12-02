import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthApi } from '../../Servicios/auth-api';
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
  enviando = signal(false);

  form = this.fb.group({
    correo: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  entrar(): void {
    if (this.form.invalid) {
      this.error.set('Escribe un correo válido y una contraseña de mínimo 8 caracteres.');
      return;
    }

    this.error.set('');
    this.mensaje.set('');
    this.enviando.set(true);

    const datos = this.form.getRawValue();
    this.servicioAuth.login(datos).subscribe({
      next: (usuario) => {
        localStorage.setItem('usuario', JSON.stringify(usuario));
        this.mensaje.set('Sesión iniciada.');
        this.enviando.set(false);
      },
      error: (e: HttpErrorResponse) => {
        this.error.set(mensajeError(e));
        this.enviando.set(false);
      },
    });
  }

  registrarme(): void {
    if (this.form.invalid) {
      this.error.set('Escribe un correo válido y una contraseña de mínimo 8 caracteres.');
      return;
    }

    this.error.set('');
    this.mensaje.set('');
    this.enviando.set(true);

    const datos = this.form.getRawValue();
    this.servicioAuth.registro(datos).subscribe({
      next: (usuario) => {
        localStorage.setItem('usuario', JSON.stringify(usuario));
        this.mensaje.set('Sesión iniciada.');
        this.enviando.set(false);
      },
      error: (e: HttpErrorResponse) => {
        this.error.set(mensajeError(e));
        this.enviando.set(false);
      },
    });
  }
}