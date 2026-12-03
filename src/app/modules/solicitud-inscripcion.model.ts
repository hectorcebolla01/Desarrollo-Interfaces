// Se llama "SolicitudInscripcion" para no chocar con el componente Inscripcion
// (¡la lección del Itinerario!)
export interface SolicitudInscripcion {
    id: number;
    fecha: Date;
    nombre: string;
    email: string;
    telefono: string;
    marca: string;
    modelo: string;
    anio: string;
    categoria: string;
    matricula: string; // ← si NO pusiste matrícula en el formulario, borra esta línea
}