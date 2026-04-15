import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'erp-citas-page',
    standalone: true,
    imports: [CommonModule],
    template: `
        <div class="space-y-4">
            <h2 class="text-2xl font-semibold">Citas</h2>
            <p class="text-sm text-surface-500">Agenda por sucursal y tipo de servicio (mock pendiente).</p>
        </div>
    `
})
export class CitasPage {}
