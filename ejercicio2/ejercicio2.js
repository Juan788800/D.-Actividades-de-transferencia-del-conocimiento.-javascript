/*Ejercicio 2 – Tabla de multiplicar personalizada
Crea un programa que: dado un número ingresado por el usuario, muestre su tabla de
multiplicar hasta el 12. El ciclo debe permitir repetir el proceso si el usuario desea
consultar otra tabla.*/


import promptSync from "prompt-sync";
const prompt = promptSync();

let repetir;

do {
  const numero = parseInt(prompt("Ingresa un numero para ver su tabla de multiplicar: "));
  console.log("Tabla de multiplicar del " + numero + ":");
    for (let i = 1; i <= 12; i++) {
        console.log(numero + "x" + i + "=" +(numero * i));
    }
    repetir = prompt("¿Deseas ver otra tabla de multiplicar? (si/no): ").toLowerCase();
} while (repetir == "si");
    console.log("Gracias por usar el programa de tablas de multiplicar");
