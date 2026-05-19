// condicionales multiples

let Velocidad = prompt("¿Cual es la velocidad Registrada?");

if (Velocidad < 30) {
  alert("Muy lento");
 }else if (Velocidad  >=30  && Velocidad  <= 60 ) {
  alert("Velocidad Moderada");
} else if (Velocidad > 60 && Velocidad <= 100) {
  alert("Rapido");
} else {
  alert("Muy rapido");
}