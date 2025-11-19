//Ejercico 3.1

const users = [
	{id: 1, name: 'Abel'},
	{id: 2, name: 'Julia'},
	{id: 3, name: 'Pedro'},
	{id: 4, name: 'Amanda'}
]

const userNames = users.map(user => user.name)
console.log(userNames)

//Ejercicio 3.2 

const usersRenamed = users2.map(user => {
  if (user.name[0] === 'A') {  
    return 'Anacleto';
  } else {
    return user.name;
  }
})
console.log(usersRenamed)

//Ejercicio 3.4

const citiesVisited = cities.map(city => {
  if (city.isVisited === true) {  
    return city.name + " (Visitado)"
  } else {
    return city.name
  }
})
