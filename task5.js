/* создай объект person с полями: name, age, city
Измени поле age через точечную нотацию
выведи все ключи и значения объекта через цикл for */

var person = {
    name: "Anhelina",
    age: 19,
    city: "Kharkiv"
};
person.age = 199;
for (let key in person) {
    console.log(key + ": " + person[key]);
}

/* Вывод:
name: Anhelina
age: 199
city: Kharkiv */