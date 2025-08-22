/* с помощью forEach создай новый массив, где каждый фрукт в верхнем регистре
выведи новый массив в консоль */

var fruits = ["apple", "banana", "orange"];
var upperLettersFruits = [];

fruits.forEach(function(fruit) {
    upperLettersFruits.push(fruit.toUpperCase());
});
console.log(upperLettersFruits);

/* Вывод: 
[ 'APPLE', 'BANANA', 'ORANGE' ] */