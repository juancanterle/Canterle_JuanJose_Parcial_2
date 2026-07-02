/*
Ejercicio 04 - Recorrer array y mostrarlo en pantalla

Tema:
Arrays + renderizado

Consigna:
Dado el array:
const productos = ["Mouse", "Teclado", "Monitor", "Notebook"];
Crear un script que recorra el array y muestre cada producto como un elemento li dentro de la lista.

Resolver debajo utilizando JavaScript puro.
*/

'use strict';

// datos
const productos = ["Mouse", "Teclado", "Monitor", "Notebook"];

// 1agarrar la lista del HTML
const listaProductos = document.getElementById("listaProductos");

// 2 limpiar antes (buena costumbre para no duplicar)
listaProductos.innerHTML = "";

// 3 recorrer el array y crear un <li> por cada producto
productos.forEach(function (producto) {
  const li = document.createElement("li");
  li.textContent = producto;
  listaProductos.appendChild(li);
});
