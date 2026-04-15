import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';
import { vehiculosMock } from './mock-data';

@Component({
    selector: 'erp-vehiculos-page',
    standalone: true,
    imports: [CommonModule, FormsModule, TableModule, InputTextModule, TagModule],
    template: `
        <div class="space-y-4">
            <div class="flex items-center justify-between gap-3">
                <div>
                    <h2 class="text-2xl font-semibold">Vehículos</h2>
                    <p class="text-sm text-surface-500">Búsqueda por coincidencia y paginación.</p>
                </div>
                <span class="text-sm text-surface-500">Total: {{ vehiculosFiltered().length }}</span>
            </div>

            <div class="flex items-center gap-2">
                <span class="p-input-icon-left w-full sm:w-80">
                    <i class="pi pi-search"></i>
                    <input pInputText class="w-full" type="text" placeholder="Buscar por cliente o placas" [(ngModel)]="term" />
                </span>
            </div>

            <p-table
                [value]="vehiculosFiltered()"
                [paginator]="true"
                [rows]="5"
                [rowsPerPageOptions]="[5,10,20]"
                responsiveLayout="scroll"
            >
                <ng-template pTemplate="header">
                    <tr>
                        <th>#</th>
                        <th>Cliente</th>
                        <th>Placas</th>
                        <th>Marca/Modelo</th>
                        <th>Año</th>
                        <th>Tipo</th>
                    </tr>
                </ng-template>
                <ng-template pTemplate="body" let-row>
                    <tr>
                        <td>{{ row.id }}</td>
                        <td>{{ row.cliente }}</td>
                        <td>{{ row.placas }}</td>
                        <td>{{ row.marca }} {{ row.modelo }}</td>
                        <td>{{ row.anio }}</td>
                        <td><p-tag [value]="row.tipoCliente" [severity]="row.tipoCliente === 'Flotilla' ? 'info' : 'success'"></p-tag></td>
                    </tr>
                </ng-template>
            </p-table>
        </div>
    `
})
export class VehiculosPage {
    term = '';
    vehiculos = vehiculosMock;

    vehiculosFiltered = computed(() => {
        const t = this.term.toLowerCase();
        return this.vehiculos.filter((v) => v.cliente.toLowerCase().includes(t) || v.placas.toLowerCase().includes(t));
    });
}
