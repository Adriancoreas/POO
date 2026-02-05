// class GYM{
//     peso: number;
//     estatura: number;
//     constructor(peso:number, estatura:number){
//         this.peso = peso;
//         this.estatura = estatura;
//     }
//     public IMC(): void{
//         let estado 
//         let imc= (this.peso / (this.estatura)**2);

       
//         //peso(kg)/talla(m)^2

//         if (imc < 18.5){
//             estado = "bajo peso";
//         }else if (imc >= 18.5 && imc <= 24.9){
//             estado = "normal";
//         }else if (imc >= 24.9 && imc <= 29.9){
//             estado = "sobre peso";
//         }else if(imc >= 30){
//             estado ="obesidad";
//         } 
    
//         console.log("Su IMC es de: " + imc + "y su estado de peso es de: " + estado );
//     }       


// }
// let cliente = new GYM(60,1.76);

// cliente.IMC()

///////////////// CONVERSOR ///////////////////////

class conversor{
    temp:number;
constructor(temp:number){
    this.temp = temp;

}


public FC():void{
    let calculo = (this.temp - 32) * (5/9)
    console.log("El calculo a Celcius es: " + calculo )
}
public CF():void{
    let calculo = (this.temp * 5/9 ) + 32
    console.log("El calculo a Fahrenheit es: " + calculo )
}
public KF():void{
    //F=(K-273.15)9/5+32 
    let calculo =  (this.temp - 273.15) * (9/5) + 32
    console.log("El calculo a Fahrenheit es: " + calculo )
}
public KC():void{
    let calculo = (this.temp - 273.15)
    console.log("El calculo a Celcius es: " + calculo )
}

}

let temperatura = new conversor(110,);
temperatura.FC()

class Sancion{
    nombre:string;
    falta:string;
    multa:number;

    constructor(nombre:string, falta:string) {
        this.nombre = nombre;
        this.falta = falta;
        this.multa = 0;
    }

    calculo(): void {

        if (this.falta == "llegada tardia") {
            this.multa = 1;
        } else if (this.falta == "caminar en el pasillo") {
            this.multa = 3;
        } else if (this.falta == "vestimenta inapropiada") {
            this.multa = 5;
        } else if (this.falta == "mal uso de instalaciones") {
            this.multa = 10;
        } else {
            console.log("Falta no reconocida");
            return;
        }

        console.log("estudiante : " + this.nombre);
        console.log("infraccion cometida: " + this.falta);
        console.log("total a pagar: $" + this.multa)
    }
}

let estudiante = new Sancion("Enrique Gonzales", "Llegada tardia");
estudiante.calculo();