import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  menuAbierto = signal(false);
  rolActual = signal<'usuario' | 'admin'>('usuario');

  alternarMenu(): void {
    this.menuAbierto.update((abierto) => !abierto);
  }

  cerrarMenu(): void {
    this.menuAbierto.set(false);
  }

  cambiarRol(rol: 'usuario' | 'admin'): void {
    this.rolActual.set(rol);
    this.cerrarMenu();
  }
}