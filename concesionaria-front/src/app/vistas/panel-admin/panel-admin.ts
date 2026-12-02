import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MarcasApi } from '../../Servicios/marcas-api';
import { ClientesApi } from '../../Servicios/clientes-api';
import { VendedoresApi } from '../../Servicios/vendedores-api';
import { VentasApi } from '../../Servicios/ventas-api';

@Component({
  imports: [RouterLink],
  selector: 'app-panel-admin',
  styleUrl: './panel-admin.css',
  templateUrl: './panel-admin.html',
})
export class PanelAdmin implements OnInit {
  private marcasApi = inject(MarcasApi);
  private clientesApi = inject(ClientesApi);
  private vendedoresApi = inject(VendedoresApi);
  private ventasApi = inject(VentasApi);

  totalMarcas = signal(0);
  totalClientes = signal(0);
  totalVendedores = signal(0);
  totalVentas = signal(0);

  ngOnInit(): void {
    this.marcasApi.listar().subscribe({ next: (d) => this.totalMarcas.set(d.length) });
    this.clientesApi.listar().subscribe({ next: (d) => this.totalClientes.set(d.length) });
    this.vendedoresApi.listar().subscribe({ next: (d) => this.totalVendedores.set(d.length) });
    this.ventasApi.listar().subscribe({ next: (d) => this.totalVentas.set(d.length) });
  }
}