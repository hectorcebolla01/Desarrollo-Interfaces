import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Vehiculo } from '../modules/vehiculo.model';

// providedIn: 'root' → hay un único servicio para toda la app
@Injectable({ providedIn: 'root' })
export class VehiculosService {
    // inject() nos da la herramienta de Angular para hacer peticiones
    private http = inject(HttpClient);

    private url = 'data/vehiculos.json';

    // Pide el JSON y lo devuelve como una lista de Vehiculo
    obtenerVehiculos(): Observable<Vehiculo[]> {
        return this.http.get<Vehiculo[]>(this.url);
    }
}