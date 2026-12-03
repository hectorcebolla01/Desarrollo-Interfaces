import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Catalogo } from './pages/catalogo/catalogo';
import { VehiculoDetalle } from './pages/vehiculo-detalle/vehiculo-detalle';
import { Itinerario } from './pages/itinerario/itinerario';
import { Inscripcion } from './pages/inscripcion/inscripcion';
import { GuiaEstilo } from './pages/guia-estilo/guia-estilo';

// Cada ruta carga un componente standalone.
// "title" cambia el título de la pestaña del navegador.
export const routes: Routes = [
  { path: '', component: Inicio, title: 'Inicio | Classic Motor' },
  { path: 'catalogo', component: Catalogo, title: 'Catálogo | Classic Motor' },
  { path: 'catalogo/:id', component: VehiculoDetalle, title: 'Ficha técnica | Classic Motor' },
  { path: 'itinerario', component: Itinerario, title: 'Itinerario | Classic Motor' },
  { path: 'inscripcion', component: Inscripcion, title: 'Inscripción | Classic Motor' },
  { path: 'guia-estilo', component: GuiaEstilo, title: 'Guía de estilo | Classic Motor' },
  { path: '**', redirectTo: '' }, // cualquier ruta desconocida vuelve al inicio
];
