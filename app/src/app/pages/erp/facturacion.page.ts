import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'erp-facturacion-page',
    standalone: true,
    imports: [CommonModule],
    template: `
        <div class="space-y-4">
            <h2 class="text-2xl font-semibold">Facturación</h2>
            <p class="text-sm text-surface-500">Emisión/CFDI (placeholder) y listados (mock pendiente).</p>
        </div>
    `
})
export class FacturacionPage {}
