import { Injectable, computed, signal } from '@angular/core';
import { SolicitudInscripcion } from '../modules/solicitud-inscripcion.model';

@Injectable({ providedIn: 'root' })
export class InscripcionesService {
    // La lista "de verdad": privada (igual que en AuthService)
    private lista = signal<SolicitudInscripcion[]>([]);

    // Para leer desde fuera
    inscripciones = this.lista.asReadonly();
    total = computed(() => this.lista().length);

    private siguienteId = 1;

    // Recibe los datos del formulario SIN id ni fecha: esos los pone el servicio
    agregar(datos: Omit<SolicitudInscripcion, 'id' | 'fecha'>) {
        const nueva: SolicitudInscripcion = {
            ...datos,
            id: this.siguienteId++,
            fecha: new Date(),
        };

        // Creamos una lista NUEVA con lo que había + la nueva
        this.lista.update((lista) => [...lista, nueva]);
    }
}