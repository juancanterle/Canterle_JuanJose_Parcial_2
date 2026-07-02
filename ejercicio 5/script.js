/*
Ejercicio 05 - Contador con botones

Tema:
Eventos + variables + actualización del DOM

Consigna:
Crear un contador que permita sumar de a 1, restar de a 1 y reiniciar el contador a 0.
El valor debe mostrarse siempre dentro del h2.

Resolver debajo utilizando JavaScript puro.
*/

'use strict';

// 1 agarrar los elementos del HTML
const contador = document.getElementById("contador");
const btnSumar = document.getElementById("btnSumar");
const btnRestar = document.getElementById("btnRestar");
const btnReiniciar = document.getElementById("btnReiniciar");

// 2. El ESTADO: una variable que vive afuera de los listeners
let cuenta = 0;

// 3 cada botón modifica la variable y actualiza el h2
btnSumar.addEventListener("click", function () {
  cuenta = cuenta + 1;
  contador.textContent = cuenta;
});

btnRestar.addEventListener("click", function () {
  cuenta = cuenta - 1;
  contador.textContent = cuenta;
});

btnReiniciar.addEventListener("click", function () {
  cuenta = 0;
  contador.textContent = cuenta;
});
