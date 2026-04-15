import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';
import { DropdownModule } from 'primeng/dropdown';
import { CalendarModule } from 'primeng/calendar';
import { ordenesMock } from './mock-data';

@Component({
    selector: 'erp-ordenes-servicio-page',
    standalone: true,
    imports: [CommonModule, FormsModule, TableModule, InputTextModule, TagModule, DropdownModule, CalendarModule],
    template: `
        <div class="space-y-4">
            <div class="flex items-center justify-between gap-3">
                <div>
                    <h2 class="text-2xl font-semibold">Órdenes de servicio</h2>
                    <p class="text-sm text-surface-500">Filtro por coincidencia, estado y rango de fechas.</p>
                </div>
                <span class="text-sm text-surface-500">Total: {{ ordenesFiltered().length }}</span>
            </div>

            <div class="flex flex-wrap items-center gap-3">
                <span class="p-input-icon-left w-full sm:w-72">
                    <i class="pi pi-search"></i>
                    <input pInputText class="w-full" type="text" placeholder="Buscar cliente o vehículo" [(ngModel)]="term" />
                </span>
                <p-dropdown [options]="estados" [(ngModel)]="estado" placeholder="Estado" optionLabel="label" optionValue="value" class="w-48"></p-dropdown>
                <p-calendar [(ngModel)]="range" selectionMode="range" dateFormat="yy-mm-dd" placeholder="Rango fechas" [showIcon]="true"></p-calendar>
            </div>

            <p-table
                [value]="ordenesFiltered()"
                [paginator]="true"
                [rows]="5"
                [rowsPerPageOptions]="[5,10,20]"
                responsiveLayout="scroll"
            >
                <ng-template pTemplate="header">
                    <tr>
                        <th>OS</th>
                        <th>Cliente</th>
                        <th>Vehículo</th>
                        <th>Estado</th>
                        <th>Ingreso</th>
                        <th>Entrega</th>
                        <th class="text-right">Total</th>
                    </tr>
                </ng-template>
                <ng-template pTemplate="body" let-row>
                    <tr>
                        <td>{{ row.id }}</td>
                        <td>{{ row.cliente }}</td>
                        <td>{{ row.vehiculo }}</td>
                        <td><p-tag [value]="row.estado" [severity]="estadoColor(row.estado)"></p-tag></td>
                        <td>{{ row.fechaIngreso }}</td>
                        <td>{{ row.fechaEntrega }}</td>
                        <td class="text-right">{{ row.total | currency:'MXN':'symbol-narrow':'1.0-0' }}</td>
                    </tr>
                </ng-template>
            </p-table>
        </div>
    `
})
export class OrdenesServicioPage {
    term = '';
    estado: string | null = null;
    range: Date[] | null = null;
    ordenes = ordenesMock;

    estados = [
        { label: 'Todos', value: null },
        { label: 'Recibido', value: 'Recibido' },
        { label: 'Proceso', value: 'Proceso' },
        { label: 'Terminado', value: 'Terminado' },
        { label: 'Entregado', value: 'Entregado' }
    ];

    ordenesFiltered = computed(() => {
        const t = this.term.toLowerCase();
        const [start, end] = this.range ?? [];
        return this.ordenes.filter((o) => {
            const matchText = o.cliente.toLowerCase().includes(t) || o.vehiculo.toLowerCase().includes(t);
            const matchEstado = this.estado ? o.estado === this.estado : true;
            const matchFecha = start && end ? this.inRange(o.fechaIngreso, start, end) : true;
            return matchText && matchEstado && matchFecha;
        });
    });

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

    private inRange(fecha: string, start: Date, end: Date) {
        const d = new Date(fecha).getTime();
        return d >= start.getTime() && d <= end.getTime();
    }
}
