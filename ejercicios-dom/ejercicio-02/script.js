// Ejercicio 2.1


const divVacio = document.createElement("div");
document.body.appendChild(divVacio);


//Ejercicio 2.2


const divConParrafo = document.createElement("div")
document.body.appendChild(divConParrafo)

const nuevoP = document.createElement("p")
divConParrafo.appendChild(nuevoP)




//Ejercicio 2.3

const nuevoDiv = document.createElement("div")
document.body.appendChild(nuevoDiv)

for (let i = 0; i <6; i++) {
  const p = document.createElement("p")
  nuevoDiv.appendChild(p)
}




//Ejercicio 2.4

const nuevoParrafo = document.createElement("p");
nuevoParrafo.textContent = 'Soy dinámico!';
document.body.appendChild(nuevoParrafo);

//Ejercicio 2.5

const h2 = document.querySelector("h2.fn-insert-here");
h2.textContent = 'Wubba Lubba dub dub';


//Ejercicio 2.6

const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter']
const ul = document.createElement("ul")
for (const app of apps) {
  const li = document.createElement("li")
  li.textContent = app
  ul.appendChild(li)
}
document.body.appendChild(ul);

//Ejercicio 2.7

const elementos = document.querySelectorAll(".fn-remove-me")
for (const elemento of elementos) {
  elemento.remove()
}


//Ejercicio 2.8

const eDelete = document.querySelectorAll(".fn-remove-me")
for (const elementD of eDelete)
elementD.remove()

let voyEnMedio = document.querySelector("div.fn-insert-here")
voyEnMedio.insertAdjacentHTML("beforebegin", "<p>Voy en medio!</p>")

let voyDentro = document.querySelectorAll("div.fn-insert-here")
for (let div of voyDentro) {
    const p = document.createElement("p")
    p.textContent = "Voy dentro!"
    div.appendChild(p)
}






