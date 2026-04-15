import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { CalendarModule } from 'primeng/calendar';
import { cotizacionesMock } from './mock-data';

@Component({
    selector: 'erp-cotizaciones-page',
    standalone: true,
    imports: [CommonModule, FormsModule, TableModule, InputTextModule, CalendarModule],
    template: `
        <div class="space-y-4">
            <div class="flex items-center justify-between gap-3">
                <div>
                    <h2 class="text-2xl font-semibold">Cotizaciones</h2>
                    <p class="text-sm text-surface-500">Filtros por coincidencia y rango de fechas.</p>
                </div>
                <span class="text-sm text-surface-500">Total: {{ cotizacionesFiltered().length }}</span>
            </div>

            <div class="flex flex-wrap items-center gap-3">
                <span class="p-input-icon-left w-full sm:w-72">
                    <i class="pi pi-search"></i>
                    <input pInputText class="w-full" type="text" placeholder="Buscar cliente o vehículo" [(ngModel)]="term" />
                </span>
                <p-calendar [(ngModel)]="range" selectionMode="range" dateFormat="yy-mm-dd" placeholder="Rango de fechas" [showIcon]="true"></p-calendar>
            </div>

            <p-table
                [value]="cotizacionesFiltered()"
                [paginator]="true"
                [rows]="5"
                [rowsPerPageOptions]="[5,10,20]"
                responsiveLayout="scroll"
            >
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
    `
})
export class CotizacionesPage {
    term = '';
    range: Date[] | null = null;
    cotizaciones = cotizacionesMock;

    cotizacionesFiltered = computed(() => {
        const t = this.term.toLowerCase();
        const [start, end] = this.range ?? [];
        return this.cotizaciones.filter((c) => {
            const matchText = c.cliente.toLowerCase().includes(t) || c.vehiculo.toLowerCase().includes(t);
            const dateOk = start && end ? this.inRange(c.fecha, start, end) : true;
            return matchText && dateOk;
        });
    });

    private inRange(fecha: string, start: Date, end: Date) {
        const d = new Date(fecha).getTime();
        return d >= start.getTime() && d <= end.getTime();
    }
}
