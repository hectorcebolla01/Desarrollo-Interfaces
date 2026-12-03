// ---------- Cronograma ----------
export type TipoActividad = 'logistica' | 'competicion' | 'social';

export interface Actividad {
    hora: string;
    titulo: string;
    descripcion: string;
    tipo: TipoActividad;
}

// ---------- Mapa ----------
export interface Punto {
    nombre: string;
    x: number;
    y: number;
}

export type TipoEtapa = 'Enlace' | 'Regularidad';

export interface Etapa {
    numero: number;
    nombre: string;
    tipo: TipoEtapa;
    distancia: number;              // km
    velocidadMedia: number | null;  // km/h, o null si es enlace
    hora: string;
}

// ---------- El JSON completo ----------
export interface DatosItinerario {
    actividades: Actividad[];
    puntos: Punto[];
    etapas: Etapa[];
}