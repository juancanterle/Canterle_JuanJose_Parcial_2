/*
Ejercicio 03 - Agregar elementos a una lista

Tema:
Creación de elementos + listas

Consigna:
Crear un script que permita agregar el texto del input como un nuevo li dentro de la lista.
Luego de agregarlo, el input debe quedar vacío.

Resolver debajo utilizando JavaScript puro.
*/

'use strict';

// 1agarrar los elementos del HTML
const tarea = document.getElementById("tarea");
const btnAgregar = document.getElementById("btnAgregar");
const listaTareas = document.getElementById("listaTareas");

// 2escuchar el click
btnAgregar.addEventListener("click", function () {
  // 3 leer el texto sin espacios de los costados
  const valor = tarea.value.trim();

  // 4 no agregar tareas vacías
  if (valor === "") {
    return;
  }

  // 5aca creo el <li> ponerle el texto y meterlo en la lista
  const li = document.createElement("li");
  li.textContent = valor;
  listaTareas.appendChild(li);

  // vacio el input
  tarea.value = "";
});
