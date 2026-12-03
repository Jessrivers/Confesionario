import { Routes } from '@angular/router';
import { Inicio } from './vistas/inicio/inicio';
import { Carros } from './vistas/carros/carros';
import { CarroDetalle } from './vistas/carro-detalle/carro-detalle';
import { Comparar } from './vistas/comparar/comparar';
import { Cotizaciones } from './vistas/cotizaciones/cotizaciones';
import { Ubicacion } from './vistas/ubicacion/ubicacion';
import { Login } from './vistas/login/login';
import { AgregarCarro } from './vistas/agregar-carro/agregar-carro';
import { Usuarios } from './vistas/usuarios/usuarios';

import { PanelAdmin } from './vistas/panel-admin/panel-admin';
import { Marcas } from './vistas/marcas/marcas';
import { Clientes } from './vistas/clientes/clientes';
import { Vendedores } from './vistas/vendedores/vendedores';
import { Ventas } from './vistas/ventas/ventas';
import { Estadisticas } from './vistas/estadisticas/estadisticas';
import { PagoExitoso } from './vistas/pago-exitoso/pago-exitoso';
import { Asistente } from './vistas/asistente/asistente';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: 'inicio', component: Inicio },
  { path: 'carros', component: Carros },
  { path: 'carros/:id', component: CarroDetalle },
  { path: 'comparar', component: Comparar },
  { path: 'cotizaciones', component: Cotizaciones },
  { path: 'ubicacion', component: Ubicacion },
  { path: 'panel-admin', component: PanelAdmin },
  { path: 'marcas', component: Marcas },
  { path: 'clientes', component: Clientes },
  { path: 'vendedores', component: Vendedores },
  { path: 'ventas', component: Ventas },
  { path: 'estadisticas', component: Estadisticas },
  { path: 'pago-exitoso', component: PagoExitoso },
  { path: 'asistente', component: Asistente },
  { path: 'login', component: Login },
  { path: 'agregar-carro', component: AgregarCarro },
  { path: 'usuarios', component: Usuarios },
  { path: '**', redirectTo: 'inicio' },
];