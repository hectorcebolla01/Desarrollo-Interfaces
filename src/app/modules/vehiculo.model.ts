//Categoria de los vehiculos
export type Categoria = 'Preguerra' | 'Clásico' | 'Youngtimer';;

export interface Vehiculo {
    id:number,
    marca:string,
    modelo:string,
    anio:number,
    categoria:Categoria,
    potencia:number,
    pais:string,
    historial:string,
    imagen:string,
    destacado:boolean,
};

