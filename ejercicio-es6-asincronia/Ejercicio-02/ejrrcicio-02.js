//Ejercicio 2.1 

const pointsList = [32, 54, 21, 64, 75, 43]
const copyPointsList = [...pointsList]
console.log(copyPointsList)

//Ejercicio 2.2

const toy = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};
const copytoy = {...toy}
console.log(copytoy)

//Ejercicio 2.3

const pointsList1 = [32, 54, 21, 64, 75, 43]
const pointsList2 = [54, 87, 99, 65, 32]

const copyPointsList1 = [...pointsList1]
const copyPointsList2 = [...pointsList2]
console.log(copyPointsList1, copyPointsList2)

//Ejercicio 2.4

const toy1 = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'}
const toyUpdate = {lights: 'rgb', power: ['Volar like a dragon', 'MoonWalk']}
const newToy = {...toy1, ...toyUpdate}
console.log(newToy)

//Ejercicio 2.5

const colors = ['rojo', 'azul', 'amarillo', 'verde', 'naranja']
const colors2 = [...colors.slice(0, 2), ...colors.slice(3)]
console.log(colors2)


