/*
Ejercicio 02 - Validar input vacío

Tema:
Inputs + condicionales

Consigna:
Crear un script que valide si el input está vacío.
Si está vacío, mostrar en el párrafo: "El nombre es obligatorio".
Si tiene contenido, mostrar: "Nombre ingresado correctamente".

Resolver debajo utilizando JavaScript puro.
*/

'use strict';

// 1 agarrar los elementos del HTML
const nombre = document.getElementById("nombre");
const mensaje = document.getElementById("mensaje");
const btnValidar = document.getElementById("btnValidar");

// 2 escuchar el click
btnValidar.addEventListener("click", function () {
  // 3. Leer lo que escribió el usuario, sacando espacios de los costados
  const valor = nombre.value.trim();

  // 4valida si esta vacio o no y muestra el mensaje correspondiente
  if (valor === "") {
    mensaje.textContent = "El nombre es obligatorio";
  } else {
    mensaje.textContent = "Nombre ingresado correctamente";
  }
});
