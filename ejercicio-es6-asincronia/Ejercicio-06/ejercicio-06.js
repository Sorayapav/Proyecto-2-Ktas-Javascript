//Ejercicio 6.1

const exams = [
    {name: 'Yuyu Cabeza Crack', score: 5},
    {name: 'Maria Aranda Jimenez', score: 1},
    {name: 'Cristóbal Martínez Lorenzo', score: 6},
    {name: 'Mercedez Regrera Brito', score: 7},
    {name: 'Pamela Anderson', score: 3},
    {name: 'Enrique Perez Lijó', score: 6},
    {name: 'Pedro Benitez Pacheco', score: 8},
    {name: 'Ayumi Hamasaki', score: 4},
    {name: 'Robert Kiyosaki', score: 2},
    {name: 'Keanu Reeves', score: 10}
];

const examsTotal = exams.reduce((suma, examen) => suma + examen.score, 0);
console.log(examsTotal);



//Ejercicio 6.2

const exams1 = [
    {name: 'Yuyu Cabeza Crack', score: 5},
    {name: 'Maria Aranda Jimenez', score: 1},
    {name: 'Cristóbal Martínez Lorenzo', score: 6},
    {name: 'Mercedez Regrera Brito', score: 7},
    {name: 'Pamela Anderson', score: 3},
    {name: 'Enrique Perez Lijó', score: 6},
    {name: 'Pedro Benitez Pacheco', score: 8},
    {name: 'Ayumi Hamasaki', score: 4},
    {name: 'Robert Kiyosaki', score: 2},
    {name: 'Keanu Reeves', score: 10}
];
const examsApproved = exams.reduce((total, alumno) => {
  if (alumno.score >= 5) {
    return total + alumno.score;
  } else {
    return total;
  }
}, 0);

console.log(examsApproved)



//Ejercicio 6.3

const mediaExamenes = exams1.reduce((totalNotas, alumno) => totalNotas + alumno.score, 0) / exams1.length;
console.log(mediaExamenes)



