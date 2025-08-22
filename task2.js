/* напиши функцию checkAge(age), которая возвращает:
"Взрослый", если возраст ≥ 18
"Ребёнок", если меньше 18
вызови её с разными числами, чтобы проверить результат.
 */

function checkAge(age) {
    if (age < 0 || age > 120) {
        return "Не существует";
    } else if (age >= 18) {
        return "Взрослый";
    } else {
        return "Ребёнок";
    }
}

console.log(checkAge(18));
console.log(checkAge(14));
console.log(checkAge(-1));

/* Вывод:
Взрослый
Ребёнок
Не существует */