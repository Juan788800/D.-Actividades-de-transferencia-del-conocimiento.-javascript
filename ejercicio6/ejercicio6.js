/*Ejercicio 6 – Juego del adivinador
Crea un programa que: genere un número aleatorio entre 1 y 20. El usuario intentará
adivinarlo y el ciclo repetirá los intentos hasta que lo logre. Cada vez que falle, el
programa debe indicar si el número buscado es mayor o menor que el ingresado.*/

import promptSync from "prompt-sync";
const prompt = promptSync();

const numeroSecreto = Math.floor(Math.random() * 20) + 1;
let intento;
console.log("Bienvenido al juego del adivinador");
console.log("He seleccionado un numero entre 1 y 20. ¿Puedes adivinar cual es?");   
do {
    intento = parseInt(prompt("Ingresa tu numero por favor: "));
    if (intento < numeroSecreto) {
        console.log("El número secreto es mayor que " + intento + ". Intenta de nuevo.");
    } else if (intento > numeroSecreto) {
        console.log("El número secreto es menor que " + intento + ". Intenta de nuevo.");
    }
} while (intento !== numeroSecreto);
console.log("Felicidades Has adivinado el número secreto era el: " + numeroSecreto);