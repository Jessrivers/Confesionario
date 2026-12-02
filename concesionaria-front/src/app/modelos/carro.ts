export interface Carro {
  noSerie: string;
  modelo: string;
  idMarca: number;
  imagen: string | null;
  color: string | null;
  tipo: string;
  anio: number;
  precio: number;
  idSucursal: number;
  idMarcaNavigation?: { nombreMarca: string };
  idSucursalNavigation?: { nombre: string };
}
