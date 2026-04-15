import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';
import { clientesMock } from './mock-data';

@Component({
    selector: 'erp-clientes-page',
    standalone: true,
    imports: [CommonModule, FormsModule, TableModule, InputTextModule, TagModule],
    template: `
        <div class="space-y-4">
            <div class="flex items-center justify-between gap-3">
                <div>
                    <h2 class="text-2xl font-semibold">Gestión de clientes</h2>
                    <p class="text-sm text-surface-500">Lista paginada con búsqueda por coincidencia.</p>
                </div>
                <span class="text-sm text-surface-500">Total: {{ clientesFiltered().length }}</span>
            </div>

            <div class="flex items-center gap-2">
                <span class="p-input-icon-left w-full sm:w-80">
                    <i class="pi pi-search"></i>
                    <input pInputText class="w-full" type="text" placeholder="Buscar por nombre o correo" [(ngModel)]="term" />
                </span>
            </div>

            <p-table
                [value]="clientesFiltered()"
                [paginator]="true"
                [rows]="5"
                [rowsPerPageOptions]="[5,10,20]"
                responsiveLayout="scroll"
            >
                <ng-template pTemplate="header">
                    <tr>
                        <th>#</th>
                        <th>Nombre</th>
                        <th>Correo</th>
                        <th>Tipo</th>
                        <th>Sucursal</th>
                    </tr>
                </ng-template>
                <ng-template pTemplate="body" let-row>
                    <tr>
                        <td>{{ row.id }}</td>
                        <td>{{ row.nombre }}</td>
                        <td>{{ row.correo }}</td>
                        <td><p-tag [value]="row.tipo" [severity]="row.tipo === 'Flotilla' ? 'info' : 'success'"></p-tag></td>
                        <td>{{ row.sucursal }}</td>
                    </tr>
                </ng-template>
            </p-table>
        </div>
    `
})
export class ClientesPage {
    term = '';
    clientes = clientesMock;

    clientesFiltered = computed(() => {
        const t = this.term.toLowerCase();
        return this.clientes.filter((c) => c.nombre.toLowerCase().includes(t) || c.correo.toLowerCase().includes(t));
    });
}
