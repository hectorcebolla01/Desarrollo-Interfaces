import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { VehiculosService } from '../../services/vehiculo.service';
import { TarjetaVehiculo } from '../../shared/tarjeta-vehiculo/tarjeta-vehiculo';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, TarjetaVehiculo],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss',
})
export class Inicio {
  private vehiculosService = inject(VehiculosService);

  private vehiculos = toSignal(this.vehiculosService.obtenerVehiculos(), {
    initialValue: [],
  });

  // Solo los coches con "destacado": true en el JSON
  destacados = computed(() => this.vehiculos().filter((v) => v.destacado));
}