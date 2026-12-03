import { Routes } from '@angular/router';
import { Catalogo } from './catalogo';
import { VehiculoDetalle } from '../vehiculo-detalle/vehiculo-detalle';

// Rutas "hijas" del catálogo.
// Las rutas son RELATIVAS a 'catalogo' (lo que pone en app.routes.ts):
//   ''    → /catalogo
//   ':id' → /catalogo/4
export const CATALOGO_ROUTES: Routes = [
    { path: '', component: Catalogo, title: 'Catálogo | Classic Motor' },
    { path: ':id', component: VehiculoDetalle, title: 'Ficha técnica | Classic Motor' },
];