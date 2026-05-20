//1. Acceso a un sistema Un sistema debe permitir el acceso a un usuario si cumple estas condiciones: 
//• El nombre de usuario es "admin". 
//• La contraseña es "1234". Si no cumple las dos condiciones, debe mostrar "Acceso denegado".

let usuario = prompt("Ingrese el usuario:");
let contraseña = prompt("Ingrese la contraseña:");

if (usuario === "admin" && contraseña === "1234") {
    console.log("Acceso permitido");
} else {
    console.log("Acceso denegado");
}