//Categoria de los vehiculos
export type categoria = ["Preguerra,Clásico,Youngtimer"];

export interface Vehiculo {
    id:number,
    marca:string,
    modelo:string,
    anio:number,
    categoria:string,
    potencia:number,
    pais:string,
    historial:string,
    imagen:string,
    destacado:boolean,
};

