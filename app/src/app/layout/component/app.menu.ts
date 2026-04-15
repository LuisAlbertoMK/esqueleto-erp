import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { AppMenuitem } from './app.menuitem';

@Component({
    selector: 'app-menu',
    standalone: true,
    imports: [CommonModule, AppMenuitem, RouterModule],
    template: `<ul class="layout-menu">
        @for (item of model; track item.label) {
            @if (!item.separator) {
                <li app-menuitem [item]="item" [root]="true"></li>
            } @else {
                <li class="menu-separator"></li>
            }
        }
    </ul> `,
})
export class AppMenu {
    model: MenuItem[] = [];

    ngOnInit() {
        this.model = [
            {
                label: 'ERP',
                items: [
                    { label: 'Dashboard', icon: 'pi pi-fw pi-home', routerLink: ['/dashboard'] },
                    { label: 'Clientes', icon: 'pi pi-fw pi-users', routerLink: ['/clientes'] },
                    { label: 'Vehículos', icon: 'pi pi-fw pi-car', routerLink: ['/vehiculos'] },
                    { label: 'Cotizaciones', icon: 'pi pi-fw pi-file-edit', routerLink: ['/cotizaciones'] },
                    { label: 'Órdenes de servicio', icon: 'pi pi-fw pi-briefcase', routerLink: ['/ordenes-servicio'] },
                    { label: 'Inventario', icon: 'pi pi-fw pi-box', routerLink: ['/inventario'] },
                    { label: 'Facturación', icon: 'pi pi-fw pi-receipt', routerLink: ['/facturacion'] },
                    { label: 'Reportes', icon: 'pi pi-fw pi-chart-line', routerLink: ['/reportes'] },
                    { label: 'Citas', icon: 'pi pi-fw pi-calendar', routerLink: ['/citas'] },
                    { label: 'Ajustes', icon: 'pi pi-fw pi-cog', routerLink: ['/ajustes'] }
                ]
            }
        ];
    }
}
