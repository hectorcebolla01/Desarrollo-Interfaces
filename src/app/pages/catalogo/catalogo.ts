import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { VehiculosService } from '../../services/vehiculo.service';

@Component({
  selector: 'app-catalogo',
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