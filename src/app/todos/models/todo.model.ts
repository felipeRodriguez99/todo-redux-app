export class Todo {
    public id: number;
    public texto: string;
    public completado: boolean;    

    constructor( texto: string ) {
        const fecha = new Date();
        fecha.setDate(fecha.getDate() + Math.random() * 1000);
        this.id = fecha.getTime();
        this.texto = texto;
        this.completado = false;        
    }
}