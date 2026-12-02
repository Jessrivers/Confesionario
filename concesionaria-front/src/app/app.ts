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
  usuario = signal(JSON.parse(localStorage.getItem("usuario") || "null"));

  alternarMenu(): void {
    this.menuAbierto.update((abierto) => !abierto);
  }

  cerrarMenu(): void {
    this.menuAbierto.set(false);
    this.usuario.set(JSON.parse(localStorage.getItem("usuario") || "null"));
  }

  cerrarSesion(): void {
    localStorage.setItem("usuario", "null");
    this.usuario.set(null);
    this.cerrarMenu();
  }
}
