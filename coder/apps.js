let nombre;
let edad;
let nochesString;
let nocheNumero;
let total=0;
const precioPorNoche=10000;


nombre=prompt("Bienvenido al sistema de reserva, escriba su nombre completo para continuar");


function inicioReserva(){

edad= prompt("Ingrese su edad para continuar");
edad= parseInt(edad);

if(isNaN(edad) || edad <= 0 ){
    alert("Por favor, coloque su numero de edad");
    return;
}

else if(edad >= 18){
    alert("Usted es mayor de edad, puede continuar con el proceso de reserva");

}else{
    alert("Lo sentimos, " + nombre + " ,debe ser mayor de dad para continuar con la reserva");
    return;
}


//bucle

while (true) {
        nochesString = prompt("Ingrese el numero de noches a reservar (Minimo 1) (costo por noche 10000)");
        nocheNumero = parseInt(nochesString);

        if (isNaN(nocheNumero) || nocheNumero <= 0) {
            alert("por favor, ingrese el numero de la cantidad de noches.");
        } else {
            break;
        }
    }


    total= precioPorNoche*nocheNumero;
alert( "resumen de la reserva"+"\n"+
        "Nombre= "+nombre+"\n"+
        "nº de noches= "+nocheNumero+"\n"+
        "Total= "+total
    )
}
inicioReserva()



