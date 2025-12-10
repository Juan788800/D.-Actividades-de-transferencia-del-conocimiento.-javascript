/*Ejercicio 5 – Tienda de productos
Crea un programa que: simule la venta de productos. El usuario podrá registrar la compra
de varios artículos hasta que decida no comprar más. Se debe calcular el total de la
compra y aplicar un descuento del 10% si el valor supera los $100.000.*/


import promptSync from "prompt-sync";
const prompt = promptSync();

let totalCompra = 0;
let comprar;
console.log("Bienvenido a la tienda de productos");

do {
    const precioProducto = parseFloat(prompt("Ingrese el precio del producto: $"));
    totalCompra += precioProducto;
    comprar = prompt("¿Desea agregar otro producto? (si/no): ");
} while (comprar == "si");

if (totalCompra > 100000) {
    const descuento = totalCompra * 0.10;
    totalCompra -= descuento;
    console.log("Se ha aplicado un descuento del 10%. Descuento: $" + descuento);
}
console.log("El total de su compra es: $" + totalCompra);