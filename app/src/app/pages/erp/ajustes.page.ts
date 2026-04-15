import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'erp-ajustes-page',
    standalone: true,
    imports: [CommonModule],
    template: `
        <div class="space-y-4">
            <h2 class="text-2xl font-semibold">Ajustes</h2>
            <p class="text-sm text-surface-500">Tema, sucursales, técnicos, Stripe/planes (mock pendiente).</p>
        </div>
    `
})
export class AjustesPage {}
