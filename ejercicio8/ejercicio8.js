/*Ejercicio 8 – Control de acceso
Crea un programa que: solicite un usuario y contraseña. El programa debe permitir hasta
3 intentos; si el usuario falla en todos, mostrar un mensaje de “Acceso denegado”. Si
acierta, mostrar “Bienvenido”.*/

import promptSync from "prompt-sync";
const prompt = promptSync();

const usuarioCorrecto = "juanmanuel";
const contrasenaCorrecta = "1095917907";
let intentos = 0;
let accesoConcedido = false;
while (intentos < 3) {
    const usuarioIngresado = prompt("Ingrese su usuario: ");
    const contrasenaIngresada = prompt("Ingrese su contraseña: ");
    if (usuarioIngresado === usuarioCorrecto && contrasenaIngresada === contrasenaCorrecta) {
        console.log("Bienvenido");
        accesoConcedido = true;
        break;
    } else {
        intentos++;
        console.log("Usuario o contraseña incorrectos. Intento " + intentos + " de 3.");
    }
}

if (!accesoConcedido) {
    console.log("Acceso denegado");
}