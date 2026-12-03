import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ItinerarioService } from '../../services/itinerario.service';
import { DatosItinerario, TipoActividad } from '../../modules/itinerario.model';

// Valor inicial mientras llega el JSON (tres listas vacías)
const ITINERARIO_VACIO: DatosItinerario = { actividades: [], puntos: [], etapas: [] };

@Component({
  selector: 'app-itinerario',
  templateUrl: './itinerario.html',
  styleUrl: './itinerario.scss',
})
export class Itinerario {
  private itinerarioService = inject(ItinerarioService);

  itinerario = toSignal(this.itinerarioService.obtenerItinerario(), {
    initialValue: ITINERARIO_VACIO,
  });

  // Texto bonito para cada tipo de actividad
  nombresTipo: Record<TipoActividad, string> = {
    logistica: 'Logística',
    competicion: 'Competición',
    social: 'Social',
  };

  // ----- Mapa de etapas -----

  // Signal: la etapa elegida (empieza en la 1)
  etapaSeleccionada = signal(1);

  // Computed: los datos de la etapa elegida
  etapaActual = computed(() =>
    this.itinerario().etapas.find((e) => e.numero === this.etapaSeleccionada()),
  );

  // Computed: los puntos en el formato que pide SVG → "55,60 68,42 70,24 ..."
  puntosRuta = computed(() =>
    this.itinerario().puntos.map((p) => `${p.x},${p.y}`).join(' '),
  );

  // Computed: el tramo a resaltar. La etapa N va del punto N-1 al punto N.
  tramoSeleccionado = computed(() => {
    const puntos = this.itinerario().puntos;
    const n = this.etapaSeleccionada();
    if (puntos.length <= n) {
      return null; // todavía no han llegado los datos
    }
    return { desde: puntos[n - 1], hasta: puntos[n] };
  });

  // Computed: suma de los km de todas las etapas
  distanciaTotal = computed(() =>
    this.itinerario().etapas.reduce((total, etapa) => total + etapa.distancia, 0),
  );

  seleccionarEtapa(numero: number) {
    this.etapaSeleccionada.set(numero);
  }
}