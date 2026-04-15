import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'erp-reportes-page',
    standalone: true,
    imports: [CommonModule],
    template: `
        <div class="space-y-4">
            <h2 class="text-2xl font-semibold">Reportes</h2>
            <p class="text-sm text-surface-500">Reporte de gastos e indicadores administrativos (mock pendiente).</p>
        </div>
    `
})
export class ReportesPage {}
