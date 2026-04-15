import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { clientesMock, cotizacionesMock, ordenesMock, vehiculosMock } from './mock-data';

@Component({
    selector: 'erp-dashboard-page',
    standalone: true,
    imports: [CommonModule, TableModule, TagModule],
    template: `
        <div class="space-y-6">
            <div class="flex items-center justify-between">
                <div>
                    <h2 class="text-2xl font-semibold">Dashboard ERP</h2>
                    <p class="text-sm text-surface-500">Resumen de clientes, vehículos, cotizaciones y órdenes.</p>
                </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div class="p-4 rounded-lg bg-surface-0 shadow-sm border border-surface-200">
                    <p class="text-sm text-surface-500">Clientes</p>
                    <p class="text-3xl font-semibold">{{ clientesCount }}</p>
                    <p class="text-xs text-primary">+4 nuevos esta semana</p>
                </div>
                <div class="p-4 rounded-lg bg-surface-0 shadow-sm border border-surface-200">
                    <p class="text-sm text-surface-500">Vehículos</p>
                    <p class="text-3xl font-semibold">{{ vehiculosCount }}</p>
                    <p class="text-xs text-primary">Pendientes recepción: {{ pendientesRecepcion }}</p>
                </div>
                <div class="p-4 rounded-lg bg-surface-0 shadow-sm border border-surface-200">
                    <p class="text-sm text-surface-500">Cotizaciones</p>
                    <p class="text-3xl font-semibold">{{ cotizacionesCount }}</p>
                    <p class="text-xs text-primary">Última: {{ ultimaCotizacionFecha }}</p>
                </div>
                <div class="p-4 rounded-lg bg-surface-0 shadow-sm border border-surface-200">
                    <p class="text-sm text-surface-500">Órdenes en proceso</p>
                    <p class="text-3xl font-semibold">{{ ordenesProceso }}</p>
                    <p class="text-xs text-primary">Entrega próxima: {{ proximaEntrega }}</p>
                </div>
            </div>

            <div class="grid grid-cols-1 xl:grid-cols-2 gap-4">
                <div class="bg-surface-0 rounded-lg shadow-sm border border-surface-200 p-4">
                    <div class="flex items-center justify-between mb-3">
                        <h3 class="text-lg font-semibold">Cotizaciones recientes</h3>
                        <span class="text-xs text-surface-500">Últimos registros</span>
                    </div>
                    <p-table [value]="cotizaciones" [paginator]="false" responsiveLayout="scroll">
                        <ng-template pTemplate="header">
                            <tr>
                                <th>#</th>
                                <th>Cliente</th>
                                <th>Vehículo</th>
                                <th class="text-right">Total</th>
                                <th>Fecha</th>
                            </tr>
                        </ng-template>
                        <ng-template pTemplate="body" let-row>
                            <tr>
                                <td>{{ row.id }}</td>
                                <td>{{ row.cliente }}</td>
                                <td>{{ row.vehiculo }}</td>
                                <td class="text-right">{{ row.total | currency:'MXN':'symbol-narrow':'1.0-0' }}</td>
                                <td>{{ row.fecha }}</td>
                            </tr>
                        </ng-template>
                    </p-table>
                </div>

                <div class="bg-surface-0 rounded-lg shadow-sm border border-surface-200 p-4">
                    <div class="flex items-center justify-between mb-3">
                        <h3 class="text-lg font-semibold">Órdenes activas</h3>
                        <span class="text-xs text-surface-500">Estado y entregas</span>
                    </div>
                    <p-table [value]="ordenes" [paginator]="false" responsiveLayout="scroll">
                        <ng-template pTemplate="header">
                            <tr>
                                <th>OS</th>
                                <th>Cliente</th>
                                <th>Vehículo</th>
                                <th>Estado</th>
                                <th>Entrega</th>
                            </tr>
                        </ng-template>
                        <ng-template pTemplate="body" let-row>
                            <tr>
                                <td>{{ row.id }}</td>
                                <td>{{ row.cliente }}</td>
                                <td>{{ row.vehiculo }}</td>
                                <td>
                                    <p-tag [severity]="estadoColor(row.estado)" [value]="row.estado"></p-tag>
                                </td>
                                <td>{{ row.fechaEntrega }}</td>
                            </tr>
                        </ng-template>
                    </p-table>
                </div>
            </div>
        </div>
    `
})
export class DashboardPage {
    clientes = clientesMock;
    vehiculos = vehiculosMock;
    cotizaciones = cotizacionesMock;
    ordenes = ordenesMock;

    clientesCount = this.clientes.length;
    vehiculosCount = this.vehiculos.length;
    cotizacionesCount = this.cotizaciones.length;

    ordenesProceso = computed(() => this.ordenes.filter((o) => o.estado === 'Proceso').length)();

    get pendientesRecepcion() {
        return this.ordenes.filter((o) => o.estado === 'Recibido').length;
    }

    get ultimaCotizacionFecha() {
        return this.cotizaciones.at(-1)?.fecha ?? '-';
    }

    get proximaEntrega() {
        const fechas = this.ordenes.map((o) => o.fechaEntrega).sort();
        return fechas[0] ?? '-';
    }

    estadoColor(estado: string) {
        switch (estado) {
            case 'Recibido':
                return 'info';
            case 'Proceso':
                return 'warning';
            case 'Terminado':
                return 'success';
            case 'Entregado':
                return 'success';
            default:
                return 'secondary';
        }
    }
}
