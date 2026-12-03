import { Component, computed, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { VehiculosService } from '../../services/vehiculo.service';

@Component({
  selector: 'app-vehiculo-detalle',
  imports: [RouterLink],
  templateUrl: './vehiculo-detalle.html',
  styleUrl: './vehiculo-detalle.scss',
})
export class VehiculoDetalle {
  // El :id de la URL. Llega como texto ("4"), aunque sea un número.
  id = input.required<string>();

  private vehiculosService = inject(VehiculosService);

  // Todos los coches (igual que en el catálogo)
  vehiculos = toSignal(this.vehiculosService.obtenerVehiculos(), {
    initialValue: [],
  });

  // Busca el coche cuyo id coincide con el de la URL.
  // Si cambia la URL o llegan los datos, se recalcula solo.
  vehiculo = computed(() =>
    this.vehiculos().find((v) => v.id === Number(this.id())),
  );
}