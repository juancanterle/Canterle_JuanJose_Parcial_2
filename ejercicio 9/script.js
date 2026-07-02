/*
Ejercicio 09 - Mostrar solo números pares

Tema:
Arrays + lógica condicional + DOM

Consigna:
Dado el array:
const numeros = [3, 8, 12, 5, 21, 10, 7, 14];
Crear un script que recorra el array y muestre en la lista únicamente los números pares.

Resolver debajo utilizando JavaScript puro.
*/

'use strict';

// datos
const numeros = [3, 8, 12, 5, 21, 10, 7, 14];

// 1 agarrar la lista del HTML
const listaNumeros = document.getElementById("listaNumeros");

// 2 filtrar solo los pares (un número es par si el resto de dividir por 2 es 0)
const pares = numeros.filter(function (numero) {
  return numero % 2 === 0;
});

// 3 renderizar: limpiar antes y crear un <li> por cada par
listaNumeros.innerHTML = "";
pares.forEach(function (numero) {
  const li = document.createElement("li");
  li.textContent = numero;
  listaNumeros.appendChild(li);
});
