import { HttpErrorResponse } from '@angular/common/http';

export function mensajeError(e: HttpErrorResponse): string {
  if (e.status === 0) {
    return 'Sin conexión con la API: revisa que el servidor esté encendido y CORS habilitado.';
  }
  if (typeof e.error === 'string' && e.error.trim() !== '') {
    return e.error;
  }
  return e.error?.message ?? e.error?.title ?? 'Ocurrió un error inesperado.';
}