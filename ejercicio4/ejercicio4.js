/*Ejercicio 4 – Promedio de notas
Crea un programa que: lea las notas de 5 estudiantes. Calcula el promedio de cada uno y

determina, mediante condicionales, si aprueba (nota ≥ 3.0) o reprueba. Usa ciclos para
ingresar los datos de manera ordenada.*/

import promptSync from "prompt-sync";
const prompt = promptSync();

const numeroEstudiantes = 5;

for (let i = 1; i <= numeroEstudiantes; i++) {
    const nota = parseFloat(prompt("Ingrese la nota del estudiante " + i + ": "));
    const promedio = nota; 
    if (promedio >= 3.0) {
        console.log("El estudiante " + i + " ha aprobado con un promedio de: " + promedio);
    } else {
        console.log("El estudiante " + i + " ha reprobado con un promedio de: " + promedio);
    }
}