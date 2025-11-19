// Ejercicio 4.1

const ages = [22, 14, 24, 55, 65, 21, 12, 13, 90]
const adults = ages.filter(age => age > 18)
console.log(adults)

// Ejercicio 4.2

const ages1 = [22, 14, 24, 55, 65, 21, 12, 13, 90]
const evenAges = ages1.filter(age => age % 2 === 0)
console.log(evenAges)

// Ejercicio 4.3

const streamers1 = [
  {name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
  {name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
  {name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
  {name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
]
const lolStreamers = streamers1.filter(s => s.gameMorePlayed === 'League of Legends')
console.log(lolStreamers)

// Ejercicio 4.4

const streamers2 = [
  {name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
  {name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
  {name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
  {name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
]
const filteredStreamers2 = streamers2.filter(s => s.name.includes('u'))
console.log(filteredStreamers2)

// Ejercicio 4.5

const streamers3 = [
  {name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
  {name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
  {name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
  {name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
]
const legendsStreamers = streamers3
  .filter(s => s.gameMorePlayed.includes('Legends'))
  .map(s => s.age > 35 ? {...s, gameMorePlayed: s.gameMorePlayed.toUpperCase()} : s)
console.log(legendsStreamers)