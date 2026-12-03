import { Component } from '@angular/core';
import { TarjetaVehiculo } from '../../shared/tarjeta-vehiculo/tarjeta-vehiculo';
import { Vehiculo } from '../../modules/vehiculo.model';

@Component({
  selector: 'app-guia-estilo',
  imports: [TarjetaVehiculo],
  templateUrl: './guia-estilo.html',
  styleUrl: './guia-estilo.scss',
})
export class GuiaEstilo {
  // El "id" debe coincidir con las claves del mapa $paleta de _variables.scss
  colores = [
    { id: 'verde', nombre: 'British Racing Green', variable: '$color-verde', uso: 'Color principal, títulos, cabecera' },
    { id: 'verde-oscuro', nombre: 'Verde oscuro', variable: '$color-verde-oscuro', uso: 'Hover del verde' },
    { id: 'burdeos', nombre: 'Burdeos', variable: '$color-burdeos', uso: 'Acentos, etiquetas, foco' },
    { id: 'cuero', nombre: 'Cuero', variable: '$color-cuero', uso: 'Bordes y detalles' },
    { id: 'crema', nombre: 'Crema', variable: '$color-crema', uso: 'Fondo general' },
    { id: 'cromo', nombre: 'Cromo', variable: '$color-cromo', uso: 'Líneas y separadores' },
    { id: 'texto', nombre: 'Negro carbón', variable: '$color-texto', uso: 'Texto principal, pie' },
    { id: 'gris', nombre: 'Gris', variable: '$color-gris', uso: 'Texto secundario, deshabilitado' },
  ];

  // Deben coincidir con las claves del mapa $espacios
  espacios = ['xs', 'sm', 'md', 'lg', 'xl'];

  variantes = [
    { clase: 'boton--primario', nombre: 'Primario' },
    { clase: 'boton--secundario', nombre: 'Secundario' },
    { clase: 'boton--acento', nombre: 'Acento' },
  ];

  // Los estados que se pueden "forzar" con un modificador
  estados = [
    { clase: '', nombre: 'Normal' },
    { clase: 'boton--hover', nombre: 'Hover' },
    { clase: 'boton--foco', nombre: 'Foco (teclado)' },
    { clase: 'boton--pulsado', nombre: 'Pulsado' },
  ];

  // Un coche de ejemplo para enseñar la tarjeta real
  vehiculoEjemplo: Vehiculo = {
    id: 4,
    marca: 'Jaguar',
    modelo: 'E-Type',
    anio: 1961,
    categoria: 'Clásico',
    potencia: 265,
    pais: 'Reino Unido',
    historial: 'Presentado en el Salón de Ginebra de 1961.',
    imagen: 'images/vehiculos/jaguar-e-type.jpg',
    destacado: true,
  };
}