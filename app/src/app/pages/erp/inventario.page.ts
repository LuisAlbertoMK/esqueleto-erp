import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'erp-inventario-page',
    standalone: true,
    imports: [CommonModule],
    template: `
        <div class="space-y-4">
            <h2 class="text-2xl font-semibold">Inventario</h2>
            <p class="text-sm text-surface-500">Refacciones, mano de obra y paquetes (mock pendiente).</p>
        </div>
    `
})
export class InventarioPage {}
