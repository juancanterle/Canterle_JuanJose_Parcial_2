/*
Ejercicio 12 - Buscar Pokémon por nombre usando PokeAPI

Tema:
Fetch + petición GET + JSON + renderizado en DOM

Consigna:
Crear un script que permita buscar un Pokémon por nombre usando la API:
https://pokeapi.co/api/v2/pokemon/nombre-del-pokemon
Ejemplo:
https://pokeapi.co/api/v2/pokemon/pikachu
Al hacer click en el botón, se debe mostrar en pantalla:
- Nombre del Pokémon.
- Imagen frontal.
- Altura.
- Peso.
- Tipos.
Si el Pokémon no existe o la petición falla, mostrar: "No se encontró el Pokémon".

Resolver debajo utilizando JavaScript puro.
*/

const inputPokemon = document.getElementById("pokemon");
const btnBuscar = document.getElementById("btnBuscar");
const resultado = document.getElementById("resultado");

btnBuscar.addEventListener("click", function () {
  const nombrePokemon = inputPokemon.value.toLowerCase().trim();
  if (nombrePokemon === "") {
    resultado.textContent = "Por favor, ingresa un nombre de Pokémon.";
    return;
  }

  fetch(`https://pokeapi.co/api/v2/pokemon/${nombrePokemon}`)
    .then(function (response) {
      if (!response.ok) {
        throw new Error("No se encontró el Pokémon");
      }
      return response.json();
    })
    .then(function (data) {
      // Limpiar el resultado anterior
      resultado.innerHTML = "";

      // Crear elementos para mostrar la información del Pokémon
      const nombre = document.createElement("h2");
      nombre.textContent = data.name;

      const imagen = document.createElement("img");
      imagen.src = data.sprites.front_default;
      imagen.alt = data.name;

      const altura = document.createElement("p");
      altura.textContent = `Altura: ${data.height}`;

      const peso = document.createElement("p");
      peso.textContent = `Peso: ${data.weight}`;

      const tipos = document.createElement("p");
      tipos.textContent = `Tipos: ${data.types.map(t => t.type.name).join(", ")}`;

      // Agregar los elementos al resultado
      resultado.appendChild(nombre);
      resultado.appendChild(imagen);
      resultado.appendChild(altura);
      resultado.appendChild(peso);
      resultado.appendChild(tipos);
    })
    .catch(function (error) {
      resultado.textContent = error.message;
    });
});