// Ejercicio 3.1

const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela']

const nuevaUl = document.createElement("ul")

for (let country of countries) {
  const newLi = document.createElement("li")
  newLi.textContent = country
  nuevaUl.appendChild(newLi)
}

document.body.appendChild(nuevaUl)


// Ejercicio 3.2

const elementoBorrar = document.querySelector('.fn-remove-me')
if (elementoBorrar) elementoBorrar.remove()


// Ejercicio 3.3
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola']

const divCoches = document.querySelector('div[data-function="printHere"]')
const ulCars = document.createElement("ul")
divCoches.appendChild(ulCars)

for (let car of cars) {
  const li = document.createElement("li")
  li.textContent = car
  ulCars.appendChild(li)
}


// Ejercicio 3.4

const countryList = [
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1' },
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2' },
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3' },
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4' },
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5' }
]

const divContainer = document.createElement("div")
document.body.appendChild(divContainer)

for (const country of countryList) {
  const newDiv = document.createElement("div")
  const newH4 = document.createElement("h4")
  newH4.textContent = country.title

  const newImg = document.createElement("img")
  newImg.src = country.imgUrl
  newImg.alt = country.title

  newDiv.appendChild(newH4)
  newDiv.appendChild(newImg)
  divContainer.appendChild(newDiv)
}


// Ejercicio 3.5

const buttonDeleteLast = document.createElement("button")
buttonDeleteLast.textContent = "Eliminar último div"
buttonDeleteLast.addEventListener("click", () => {
  const divs = divContainer.querySelectorAll("div")
  if (divs.length > 0) {
    divs[divs.length - 1].remove()
  }
})
document.body.appendChild(buttonDeleteLast)


// Ejercicio 3.6

for (let div of divContainer.querySelectorAll("div")) {
  const buttonDelete = document.createElement("button")
  buttonDelete.textContent = "Eliminar este div"
  buttonDelete.addEventListener("click", () => {
    div.remove()
  })

  div.appendChild(buttonDelete)
}
