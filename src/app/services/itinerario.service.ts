import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DatosItinerario } from '../modules/itinerario.model';

@Injectable({providedIn:'root'})
export class ItinerarioService{
    private http = inject(HttpClient);

    private url = 'data/itinerario.json';

    obtenerItinerario(): Observable<DatosItinerario>{
        return this.http.get<DatosItinerario>(this.url);
    }
}