export interface Venta {
  noVenta: string;
  noSerie: string;
  noCliente: string;
  noVendedor: string;
  fecha: string;
  precio: number;
  noSerieNavigation?: { modelo: string };
  noClienteNavigation?: { nombre: string; apellidos: string };
  noVendedorNavigation?: { nombre: string; apellidos: string };
}
