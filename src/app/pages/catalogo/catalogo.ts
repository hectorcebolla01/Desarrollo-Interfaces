import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { VehiculosService } from '../../services/vehiculo.service';
import { TarjetaVehiculo } from '../../shared/tarjeta-vehiculo/tarjeta-vehiculo';

@Component({
  selector: 'app-catalogo',
  imports:[TarjetaVehiculo],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.scss',
})
export class Catalogo {
  // 1. Pedimos el servicio a Angular (la taquilla)
  private vehiculosService = inject(VehiculosService);

  // 2. Convertimos el Observable en un signal.
  //    Empieza siendo [] y se rellena cuando llega el JSON.
  vehiculos = toSignal(this.vehiculosService.obtenerVehiculos(), {
    initialValue: [],
  });
}