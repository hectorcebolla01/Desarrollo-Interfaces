import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { authGuard } from './guards/auth.guard';

// Inicio: carga normal (es la primera página, la queremos al momento).
// Catálogo: lo pasaremos a loadChildren en el paso 11b.
// El resto: LAZY LOADING → cada una en su propio archivo, que solo se descarga al entrar.
export const routes: Routes = [
  { path: '', component: Inicio, title: 'Inicio | Classic Motor' },

  {
    path: 'catalogo',
    loadChildren: () => import('./pages/catalogo/catalogo.routes').then((m) => m.CATALOGO_ROUTES),
  },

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

  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
    title: 'Acceso | Classic Motor',
  },
  {
    path: 'panel',
    loadComponent: () => import('./pages/panel/panel').then((m) => m.Panel),
    canActivate: [authGuard], // ← el portero
    title: 'Panel | Classic Motor',
  },

  { path: '**', redirectTo: '' },
];