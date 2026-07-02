/*
Ejercicio 01 - Cambiar texto de un elemento

Tema:
DOM básico + evento click

Consigna:
Crear un script que, al hacer click en el botón, cambie el texto del h1 por:
"Título modificado con JavaScript".

Resolver debajo utilizando JavaScript puro.
*/

'use strict';

// agarrar los elementos del HTML
const titulo = document.getElementById("titulo");
const btnCambiar = document.getElementById("btnCambiar");

// escuchar el click
btnCambiar.addEventListener("click", function () {
  // 3 cambiar el texto del h1
  titulo.textContent = "Título modificado con JavaScript";
});
