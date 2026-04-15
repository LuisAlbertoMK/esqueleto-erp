export type Cliente = {
    id: number;
    nombre: string;
    correo: string;
    tipo: 'Particular' | 'Flotilla';
    sucursal: string;
};

export type Vehiculo = {
    id: number;
    cliente: string;
    placas: string;
    marca: string;
    modelo: string;
    anio: number;
    tipoCliente: 'Particular' | 'Flotilla';
};

export type Cotizacion = {
    id: number;
    cliente: string;
    vehiculo: string;
    total: number;
    fecha: string;
};

export type OrdenServicio = {
    id: string;
    cliente: string;
    vehiculo: string;
    estado: 'Recibido' | 'Proceso' | 'Terminado' | 'Entregado';
    total: number;
    fechaIngreso: string;
    fechaEntrega: string;
};

export const clientesMock: Cliente[] = [
    { id: 101, nombre: 'Juan Pérez', correo: 'juan@example.com', tipo: 'Particular', sucursal: 'Centro' },
    { id: 102, nombre: 'LogiFlot SA', correo: 'flotilla@logi.com', tipo: 'Flotilla', sucursal: 'Norte' },
    { id: 103, nombre: 'María López', correo: 'maria@example.com', tipo: 'Particular', sucursal: 'Centro' },
    { id: 104, nombre: 'TransMex', correo: 'ops@transmex.mx', tipo: 'Flotilla', sucursal: 'Sur' },
    { id: 105, nombre: 'Carlos Díaz', correo: 'carlos@example.com', tipo: 'Particular', sucursal: 'Norte' }
];

export const vehiculosMock: Vehiculo[] = [
    { id: 201, cliente: 'Juan Pérez', placas: 'ABC-123', marca: 'Toyota', modelo: 'Corolla', anio: 2020, tipoCliente: 'Particular' },
    { id: 202, cliente: 'LogiFlot SA', placas: 'FLE-456', marca: 'Ford', modelo: 'Transit', anio: 2021, tipoCliente: 'Flotilla' },
    { id: 203, cliente: 'María López', placas: 'XYZ-789', marca: 'Nissan', modelo: 'Sentra', anio: 2019, tipoCliente: 'Particular' },
    { id: 204, cliente: 'TransMex', placas: 'TMX-001', marca: 'Isuzu', modelo: 'NQR', anio: 2022, tipoCliente: 'Flotilla' }
];

export const cotizacionesMock: Cotizacion[] = [
    { id: 301, cliente: 'Juan Pérez', vehiculo: 'Corolla 2020', total: 8500, fecha: '2026-02-10' },
    { id: 302, cliente: 'LogiFlot SA', vehiculo: 'Transit 2021', total: 23500, fecha: '2026-02-11' },
    { id: 303, cliente: 'María López', vehiculo: 'Sentra 2019', total: 6400, fecha: '2026-02-12' }
];

export const ordenesMock: OrdenServicio[] = [
    { id: 'OS-5001', cliente: 'Juan Pérez', vehiculo: 'Corolla 2020', estado: 'Proceso', total: 12500, fechaIngreso: '2026-02-08', fechaEntrega: '2026-02-12' },
    { id: 'OS-5002', cliente: 'LogiFlot SA', vehiculo: 'Transit 2021', estado: 'Recibido', total: 18600, fechaIngreso: '2026-02-10', fechaEntrega: '2026-02-14' },
    { id: 'OS-5003', cliente: 'TransMex', vehiculo: 'Isuzu NQR 2022', estado: 'Terminado', total: 29750, fechaIngreso: '2026-02-05', fechaEntrega: '2026-02-09' }
];
