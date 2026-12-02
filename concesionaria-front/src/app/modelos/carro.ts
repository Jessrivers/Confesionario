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
  cilindros?: number;
  transmision?: string;
  descripcion?: string | null;
  idMarcaNavigation?: {
    nombreMarca: string;
  };
  idSucursalNavigation?: {
    nombre: string;
  };
}