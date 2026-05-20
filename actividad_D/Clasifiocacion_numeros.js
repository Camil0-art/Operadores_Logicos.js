//3. Clasificación de números Crea un programa que pida un número entero y muestre: 
//• "Número positivo" si el número es mayor que 0. 
//• "Número negativo" si es menor que 0. 
//• "Cero" si es igual a 0.


let numero = parseInt(prompt("Ingrese un número entero:"));

if (numero > 0) {
    console.log("Número positivo");
} else if (numero < 0) {
    console.log("Número negativo");
} else {
    console.log("Cero");
}
