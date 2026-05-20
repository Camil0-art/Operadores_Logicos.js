//4. Menú de opciones
//Un cajero automático presenta el siguiente menú:
//1. Consultar saldo
//2. Retirar dinero
//3. Depositar dinero
//4. Salir
//Crea un programa con switch que muestre la acción correspondiente según el número
//ingresado.


let opcion = Number(prompt("Seleccione una opción del 1 al 4"));

switch(opcion){

    case 1:
        alert("Su saldo es de $500.000");
        break;

    case 2:
        alert("Retiro realizado");
        break;

    case 3:
        alert("Depósito realizado");
        break;

    case 4:
        alert("Gracias por usar el cajero");
        break;

    default:
        alert("Opción incorrecta");
}