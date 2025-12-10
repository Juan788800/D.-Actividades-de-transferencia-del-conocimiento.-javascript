/*Ejercicio 1 – Números primos
Crea un programa que: muestre todos los números primos entre 1 y 50. Utiliza ciclos y
condicionales para verificar qué números cumplen la condición de ser primos.*/


import promptSync from "prompt-sync";
const prompt = promptSync();
console.log("Números primos entre 1 y 50:");

for (let num = 2; num <= 50; num++) {
  let esPrimo = true;
    for (let i = 2; i < num; i++) {
        if (num % i == 0) {
            esPrimo = false;
            break;
        }
    }
    if (esPrimo) {
        console.log(num);
    }
}
