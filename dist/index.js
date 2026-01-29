"use strict";
// class POO {
//     codigo:string;
//     nombre:string;
//     edad:number;
//     laboratorio: number;
//     parcial:number;
Object.defineProperty(exports, "__esModule", { value: true });
// constructor(_codigo:string,_nombre:string,_edad:number,_laboratorio:number,_parcial:number){
//     this.codigo = _codigo;
//     this.nombre = _nombre;
//     this.edad = _edad;
//     this.laboratorio = _laboratorio;
//     this.parcial = _parcial 
// }
// public mostrarDatos(): void{
//     console.log("El estudiante: " + this.nombre);
//     console.log("codigo: " + this.codigo)
//     console.log("Tiene las notas - laboratorio: " + this.laboratorio + " Parcial: " + this.parcial)
// }
// }
class Redes {
    constructor(_nombre, _lab1, _lab2, _lab3, _parcial1, _parcial2, _parcial3) {
        this.nombre = _nombre;
        this.lab1 = _lab1;
        this.lab2 = _lab2;
        this.lab3 = _lab3;
        this.parcial1 = _parcial1;
        this.parcial2 = _parcial2;
        this.parcial3 = _parcial3;
    }
    mostrar() {
        let prom1 = ((this.lab1 * 0.60) + (this.parcial1 * 0.40)) / 3;
        let prom2 = ((this.lab2 * 0.60) + (this.parcial2 * 0.40)) / 3;
        let prom3 = ((this.lab3 * 0.60) + (this.parcial3 * 0.40)) / 3;
        let notafinal = prom1 + prom2 + prom3;
        console.log("El estudiante: " + this.nombre + " Su nota final es: " + notafinal);
    }
}
// objeto instanciado a POO
// let estudiante = new POO('u20110430','Willian Jose Morales',33,10,10);
// estudiante.mostrarDatos();
// objeto instanciado a Redes 
let estudiante1 = new Redes('Josue Felix Ulloa', 10, 10, 10, 10, 10, 10);
estudiante1.mostrar();
//# sourceMappingURL=index.js.map