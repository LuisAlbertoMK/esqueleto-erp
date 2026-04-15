import { Routes } from '@angular/router';
import { AppLayout } from './app/layout/component/app.layout';
import { AjustesPage } from './app/pages/erp/ajustes.page';
import { CitasPage } from './app/pages/erp/citas.page';
import { ClientesPage } from './app/pages/erp/clientes.page';
import { CotizacionesPage } from './app/pages/erp/cotizaciones.page';
import { DashboardPage } from './app/pages/erp/dashboard.page';
import { FacturacionPage } from './app/pages/erp/facturacion.page';
import { InventarioPage } from './app/pages/erp/inventario.page';
import { OrdenesServicioPage } from './app/pages/erp/ordenes-servicio.page';
import { ReportesPage } from './app/pages/erp/reportes.page';
import { VehiculosPage } from './app/pages/erp/vehiculos.page';
import { Notfound } from './app/pages/notfound/notfound';

export const appRoutes: Routes = [
    {
        path: '',
        component: AppLayout,
        children: [
            { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
            { path: 'dashboard', component: DashboardPage },
            { path: 'clientes', component: ClientesPage },
            { path: 'vehiculos', component: VehiculosPage },
            { path: 'cotizaciones', component: CotizacionesPage },
            { path: 'ordenes-servicio', component: OrdenesServicioPage },
            { path: 'inventario', component: InventarioPage },
            { path: 'facturacion', component: FacturacionPage },
            { path: 'reportes', component: ReportesPage },
            { path: 'citas', component: CitasPage },
            { path: 'ajustes', component: AjustesPage }
        ]
    },
    { path: 'auth', loadChildren: () => import('./app/pages/auth/auth.routes') },
    { path: 'notfound', component: Notfound },
    { path: '**', redirectTo: '/notfound' }
];
