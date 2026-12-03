import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { VehiculosService } from '../../services/vehiculo.service';
import { TarjetaVehiculo } from '../../shared/tarjeta-vehiculo/tarjeta-vehiculo';
import { Categoria } from '../../modules/vehiculo.model';

// Las opciones del filtro: las 3 categorías + "Todas"
type FiltroCategoria = Categoria | 'Todas';

@Component({
  selector: 'app-catalogo',
  imports: [TarjetaVehiculo],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.scss',
})
export class Catalogo {
  private vehiculosService = inject(VehiculosService);

  // A1: todos los coches (llegan del JSON)
  vehiculos = toSignal(this.vehiculosService.obtenerVehiculos(), {
    initialValue: [],
  });

  // Los botones que se pintarán
  categorias: FiltroCategoria[] = ['Todas', 'Preguerra', 'Clásico', 'Youngtimer'];

  // A2 y A3: lo que elige el usuario (signals)
  categoriaSeleccionada = signal<FiltroCategoria>('Todas');
  busqueda = signal('');

  // A4: la "fórmula". Se recalcula sola si cambia
  // vehiculos(), categoriaSeleccionada() o busqueda()
  vehiculosFiltrados = computed(() => {
    const categoria = this.categoriaSeleccionada();
    const texto = this.busqueda().toLowerCase().trim();

    return this.vehiculos().filter((vehiculo) => {
      const coincideCategoria = categoria === 'Todas' || vehiculo.categoria === categoria;
      const coincideTexto = `${vehiculo.marca} ${vehiculo.modelo}`
        .toLowerCase()
        .includes(texto);

      return coincideCategoria && coincideTexto; // se queda si cumple las dos
    });
  });

  // Al pulsar un botón de categoría
  cambiarCategoria(categoria: FiltroCategoria) {
    this.categoriaSeleccionada.set(categoria);
  }

  // Al escribir en el buscador
  cambiarBusqueda(evento: Event) {
    const input = evento.target as HTMLInputElement;
    this.busqueda.set(input.value);
  }
}