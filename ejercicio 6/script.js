/*
Ejercicio 06 - Detectar cantidad de caracteres

Tema:
Eventos de teclado + strings

Consigna:
Crear un script que actualice en tiempo real la cantidad de caracteres escritos en el textarea.
Ejemplo: "Caracteres: 25".

Resolver debajo utilizando JavaScript puro.
*/

'use strict';

// 1 agarrar los elementos del HTML
const comentario = document.getElementById("comentario");
const cantidad = document.getElementById("cantidad");

// 2 escuchar el evento "input" (se dispara cada vez que se escribe)
comentario.addEventListener("input", function () {
  // 3 mostrar en tiempo real la cantidad de caracteres
  cantidad.textContent = "Caracteres: " + comentario.value.length;
});
