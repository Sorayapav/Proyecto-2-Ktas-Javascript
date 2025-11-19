const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];

function findArrayIndex(array, text) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === text) return i;
  }
  return -1;
}

function removeItem(array, text) {
  const index = findArrayIndex(array, text);
  if (index !== -1) array.splice(index, 1);
  return array;
}

console.log(findArrayIndex(mainCharacters, "Luke"));
console.log(findArrayIndex(mainCharacters, "Han Solo"));
console.log(findArrayIndex(mainCharacters, "Yoda"));

let characters = [...mainCharacters];
console.log(removeItem(characters, "Rey"));
console.log(removeItem(characters, "Han Solo"));
console.log(removeItem(characters, "Yoda"));

