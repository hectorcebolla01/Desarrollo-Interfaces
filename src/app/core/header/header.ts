import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  // Signal: true si el menú móvil está abierto
  menuAbierto = signal(false);

  enlaces = [
    { ruta: '/', texto: 'Inicio' },
    { ruta: '/catalogo', texto: 'Catálogo' },
    { ruta: '/itinerario', texto: 'Itinerario' },
    { ruta: '/inscripcion', texto: 'Inscripción' },
    { ruta: '/guia-estilo', texto: 'Guía de estilo' },
  ];

  alternarMenu() {
    this.menuAbierto.update((abierto) => !abierto);
  }

  cerrarMenu() {
    this.menuAbierto.set(false);
  }
}
