/*
Ejercicio 07 - Filtrar nombres de un array

Tema:
Arrays + strings + filtro dinámico

Consigna:
Dado el array:
const alumnos = ["Ana", "Bruno", "Carla", "Diego", "Elena", "Federico"];
Crear un script que permita buscar alumnos por texto.
A medida que el usuario escribe, deben mostrarse en la lista solo los nombres que incluyan el texto ingresado.

Resolver debajo utilizando JavaScript puro.
*/

'use strict';

// datos
const alumnos = ["Ana", "Bruno", "Carla", "Diego", "Elena", "Federico"];

// 1a garrar los elementos del HTML
const busqueda = document.getElementById("busqueda");
const resultado = document.getElementById("resultado");

// 2 escuchar el evento input (en tiempo real)
busqueda.addEventListener("input", function () {
  // texto buscado en minúsculas (para no distinguir mayúsculas)
  const texto = busqueda.value.toLowerCase();

  // filtrar los que incluyan ese texto
  const filtrados = alumnos.filter(function (alumno) {
    return alumno.toLowerCase().includes(texto);
  });

  // renderizar: limpiar antes y crear un <li> por cada resultado
  resultado.innerHTML = "";
  filtrados.forEach(function (alumno) {
    const li = document.createElement("li");
    li.textContent = alumno;
    resultado.appendChild(li);
  });
});
