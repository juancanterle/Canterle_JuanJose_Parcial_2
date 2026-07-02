/*
Ejercicio 11 - Validación simple de formulario

Tema:
Formulario + validaciones + submit

Consigna:
Crear un script que valide el formulario al enviarlo.
Condiciones:
- El usuario no puede estar vacío.
- El email no puede estar vacío.
- El email debe contener @.
Si hay error, mostrar el mensaje correspondiente en el párrafo y evitar el envío del formulario.
Si todo está correcto, mostrar: "Formulario enviado correctamente".

Resolver debajo utilizando JavaScript puro.
*/

'use strict';

// datos (los id tienen que ser IDÉNTICOS a los del HTML)
const form = document.getElementById("formulario");
const usuario = document.getElementById("usuario");
const email = document.getElementById("email");
const mensaje = document.getElementById("error");

// 1 escuchar el evento submit del formulario
form.addEventListener("submit", function (event) {
  // evitar que se recargue la página
  event.preventDefault();

  // 2 validar los campos
  if (usuario.value.trim() === "") {
    mensaje.textContent = "El usuario no puede estar vacío.";
    return;
  }

  if (email.value.trim() === "") {
    mensaje.textContent = "El email no puede estar vacío.";
    return;
  }

  if (!email.value.includes("@")) {
    mensaje.textContent = "El email debe contener @.";
    return;
  }

  // si todo está correcto
  mensaje.textContent = "Formulario enviado correctamente.";
});
