/*Ejercicio 3 – Cajero automático
Crea un programa que: simule un cajero automático. El usuario inicia con un saldo
definido en una variable constante. Podrá retirar dinero varias veces mientras tenga
fondos suficientes. Si intenta retirar más de lo que tiene, debe aparecer un mensaje de
error y no permitir la transacción.*/

import promptSync from "prompt-sync";
const prompt = promptSync();

const saldoInicial = 1000;
let saldoActual = saldoInicial;
let retirar;
console.log("Bienvenido al cajero automático. Su saldo inicial es de: $" + saldoInicial);

do {
    const montoRetirar = parseFloat(prompt("Ingrese el monto a retirar: $"));
    if (montoRetirar > saldoActual) {
        console.log("Error: Fondos insuficientes. Su saldo actual es de: $" + saldoActual);
    } else {
        saldoActual -= montoRetirar;
        console.log("Retiro exitoso. Su nuevo saldo es de: $" + saldoActual);
    }
    retirar = prompt("¿Desea realizar otro retiro? (si/no): ");
} while (retirar === "si" && saldoActual > 0);

if (saldoActual <= 0) {
    console.log("Su saldo es cero. No puede realizar mas retiros.");
} else {
    console.log("Gracias por usar el cajero automatico. Su saldo final es de: $" + saldoActual);
}
