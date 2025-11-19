
//Ejercicio 9.1

const img = document.querySelector('.random-image')

const randomId = Math.floor(Math.random() * 151) + 1

const url = `https://pokeapi.co/api/v2/pokemon/${randomId}`

fetch(url)
  .then(response => response.json())
  .then(pokemon => {
    img.src = pokemon.sprites.back_default
    img.alt = pokemon.name

    console.log(`Pokémon #${pokemon.id}: ${pokemon.name}`)
  })
