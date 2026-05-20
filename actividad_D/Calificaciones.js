//5. Sistema de calificaciones con condiciones lógicas
//Un estudiante aprueba una materia si:
//• Su nota final es mayor o igual a 60 y
//• Su asistencia es mayor o igual al 80%.
//Si no cumple ambas condiciones, debe mostrar "Reprobado".


let nota = parseFloat(prompt("Ingrese la nota final:"));
let asistencia = parseInt(prompt("Ingrese el porcentaje de asistencia:"));

if (nota >= 60 && asistencia >= 80) {
    console.log("Aprobado");
} else {
    console.log("Reprobado");
}