/*
Ejercicio 10 - Convertir texto a mayúsculas

Tema:
Strings + input + DOM

Consigna:
Crear un script que, al hacer click en el botón, tome el texto ingresado, lo convierta a mayúsculas y lo muestre en el párrafo.

Resolver debajo utilizando JavaScript puro.
*/

'use strict';

// 1 agarrar los elementos del HTML
const texto = document.getElementById("texto");
const btnConvertir = document.getElementById("btnConvertir");
const resultado = document.getElementById("resultado");

// 2 escuchar el click
btnConvertir.addEventListener("click", function () {
  // tomar el texto y convertirlo a mayúsculas con toUpperCase()
  resultado.textContent = texto.value.toUpperCase();
});
