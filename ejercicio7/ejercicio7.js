/*Ejercicio 7 – Contador de pares e impares
Crea un programa que: permita al usuario ingresar 10 números. Al final, muestra cuántos
fueron pares y cuántos impares.*/

import promptSync from "prompt-sync";
const prompt = promptSync();

let contadorPares = 0;
let contadorImpares = 0;
console.log("Ingrese 10 nueros por favor:");

for (let i = 1; i <= 10; i++) {
    const numero = parseInt(prompt("Numero " + i + ": "));
    if (numero % 2 === 0) {
        contadorPares++;
    } else {
        contadorImpares++;
    }
}

console.log("Cantidad de números pares: " + contadorPares);
console.log("Cantidad de números impares: " + contadorImpares);