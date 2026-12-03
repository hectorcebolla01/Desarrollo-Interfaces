import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Catalogo } from './pages/catalogo/catalogo';
import { VehiculoDetalle } from './pages/vehiculo-detalle/vehiculo-detalle';

// Inicio: carga normal (es la primera página, la queremos al momento).
// Catálogo: lo pasaremos a loadChildren en el paso 11b.
// El resto: LAZY LOADING → cada una en su propio archivo, que solo se descarga al entrar.
export const routes: Routes = [
  { path: '', component: Inicio, title: 'Inicio | Classic Motor' },

  { path: 'catalogo', component: Catalogo, title: 'Catálogo | Classic Motor' },
  { path: 'catalogo/:id', component: VehiculoDetalle, title: 'Ficha técnica | Classic Motor' },

  {
    path: 'itinerario',
    loadComponent: () => import('./pages/itinerario/itinerario').then((m) => m.Itinerario),
    title: 'Itinerario | Classic Motor',
  },
  {
    path: 'inscripcion',
    loadComponent: () => import('./pages/inscripcion/inscripcion').then((m) => m.Inscripcion),
    title: 'Inscripción | Classic Motor',
  },
  {
    path: 'guia-estilo',
    loadComponent: () => import('./pages/guia-estilo/guia-estilo').then((m) => m.GuiaEstilo),
    title: 'Guía de estilo | Classic Motor',
  },

  { path: '**', redirectTo: '' },
];