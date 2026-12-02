import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Usuario } from './modelos/usuario';

function leerUsuarioStorage(): Usuario | null {
  try {
    const raw = localStorage.getItem('usuario');
    if (!raw || raw === 'null') return null;
    return JSON.parse(raw) as Usuario;
  } catch {
    return null;
  }
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  menuAbierto = signal(false);
  usuario = signal<Usuario | null>(leerUsuarioStorage());

  alternarMenu(): void {
    this.menuAbierto.update((abierto) => !abierto);
  }

  cerrarMenu(): void {
    this.menuAbierto.set(false);
    this.usuario.set(leerUsuarioStorage());
  }

  cerrarSesion(): void {
    localStorage.removeItem('usuario');
    this.usuario.set(null);
    this.menuAbierto.set(false);
  }
}