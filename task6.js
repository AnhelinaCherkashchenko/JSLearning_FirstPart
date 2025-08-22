/* создай функцию describePerson(p), которая принимает объект p
функция возвращает строку типа: "Имя: Alex, Возраст: 25, Город: Kyiv"
проверь её с объектом, созданным в предыдущем задании */

var person = {
    name: "Anhelina",
    age: 19,
    city: "Kharkiv"
};
function describePerson(p) {
    if (typeof p !== "object" || p === null || Array.isArray(p)) {
        return "Не объект";
    }
    let result = [];
    for (let key in p) {
        result.push(key + ": " + p[key]);
    }
    return result.join(", ");
}
console.log(describePerson(person));

/* Вывод:
name: Anhelina, age: 19, city: Kharkiv */