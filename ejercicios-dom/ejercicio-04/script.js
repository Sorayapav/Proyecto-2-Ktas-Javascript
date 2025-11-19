// Ejercicio 4.1

const button = document.createElement("button")
button.id = "btnToClick"
button.textContent = "Click me!"
document.body.appendChild(button)

button.addEventListener('click', function(event) {
  console.log(event)
});

//Ejercicio 4.2

const input = document.createElement("input")
document.body.appendChild(input)

input.addEventListener('focus', function(event) {
  console.log(input.value)
})

// Ejercicio 4.3

const input1 = document.createElement("input");
document.body.appendChild(input1);

input1.addEventListener('input', function(event) {
  console.log(input1.value);
});

