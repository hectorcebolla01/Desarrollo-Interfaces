import { Component, input } from '@angular/core';
import { Vehiculo } from '../../modules/vehiculo.model';

@Component({
  selector: 'app-tarjeta-vehiculo',
  templateUrl: './tarjeta-vehiculo.html',
  styleUrl: './tarjeta-vehiculo.scss',
})
export class TarjetaVehiculo {
  // Entrada: el coche que nos pasa el componente padre (Catálogo o Inicio).
  // required → es obligatorio pasarlo; sin él, Angular da error.
  vehiculo = input.required<Vehiculo>();  
}