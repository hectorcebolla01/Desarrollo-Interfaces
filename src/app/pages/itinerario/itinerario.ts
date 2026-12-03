import { Component } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ItinerarioService } from '../../services/itinerario.service';
import { TipoActividad } from '../../modules/itinerario.model';
@Component({
  selector: 'app-itinerario',
  templateUrl: './itinerario.html',
  styleUrl: './itinerario.scss',
})
export class Itinerario {}
