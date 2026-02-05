/* jshint esversion: 6 */
console.log('#5. JavaScript homework example file');
/*
 * #1
 *
 * Створіть функцію counter(), яка має реалізувати лічильник за допомогою замикання:
 * функція може приймати число як аргумент counter(n)
 * якщо число передано у функцію - лічба починається із зазначеного числа
 * якщо ні - то лічба триває
 */
// Base
const counter = (function() {
    let count = 0;
    return function(n) {
        if (n !== undefined) {
            count = n;
        }
        return count++;
    };
})();

console.log(counter()); // 0
console.log(counter()); // 1
console.log(counter(100)); // 100
console.log(counter()); // 101
console.log(counter()); // 102
console.log(counter(500)); // 500
console.log(counter()); // 501
console.log(counter()); // 502
console.log(counter(0)); // 0
console.log(counter()); // 0
console.log(counter()); // 1


// Arrow Method
const counter2 = ((count2 = 0) => n => {if (n !== undefined) count2 = n; return count2++;})();

console.log(counter2());
console.log(counter2());
console.log(counter2(200));
console.log(counter2());
console.log(counter2());
console.log(counter2(-100));
console.log(counter2());
console.log(counter2());
console.log(counter2(0));
console.log(counter2());

console.log('next task below');

/*
 * #2
 *
 * Створіть функцію counterFactory, яка має реалізувати три методи за допомогою замикання:
 * початкове значення лічильника - 0
 * counterFactory.value() - повертає значення лічильника
 * counterFactory.value(n) - встановлює значення лічильника, повертає нове значення
 * counterFactory.increment() - збільшує значення лічильника на 1
 * counterFactory.decrement() - зменшує значення лічильника на 1
 */
 const counterFactory = (function () {
    let watch = 0;
    return {
    value(n) {
        if (n !== undefined) {
         watch = n;
    }
    return watch;
    },
    increment() {
        watch++;
    },
    decrement() {
        watch--;
    }
    };
 })();

console.log(counterFactory.value()); // 0
counterFactory.increment();
counterFactory.increment();
counterFactory.increment();
console.log(counterFactory.value()); // 3
counterFactory.decrement();
counterFactory.decrement();
console.log(counterFactory.value()); // 1
console.log(counterFactory.value(100)); // 100
counterFactory.decrement();
console.log(counterFactory.value()); // 99
console.log(counterFactory.value(200)); // 200
counterFactory.increment();
console.log(counterFactory.value()); // 201

// Another Method with function (Easy to read)
const counterFactory2 = (function(){
    let watch2 = 0;
    return {
        value2: function(n) {
            if (n !== undefined) {
                watch2 = n;
            }
            return watch2;
        },
        increment2: function() {
            watch2++;
        },
        decrement2: function() {
            watch2--;
        },
    };
})();

console.log(counterFactory2.value2()); // 0
counterFactory2.increment2();
counterFactory2.increment2();
counterFactory2.increment2();
console.log(counterFactory2.value2()); // 3
counterFactory2.decrement2();
counterFactory2.decrement2();
console.log(counterFactory2.value2()); // 1
console.log(counterFactory2.value2(100)); // 100
counterFactory2.decrement2();
console.log(counterFactory2.value2()); // 99
console.log(counterFactory2.value2(200)); // 200
counterFactory2.increment2();
console.log(counterFactory2.value2()); // 201

console.log('next task below');

/*
 * #3
 *
 * Створіть функцію myPow(a, b, myPrint). Всередині реалізуйте рекурсію для підрахунку результату піднесення числа a до ступеня b.
 * - Функція myPrint(a, b, res) - глобальна функція, що має генерувати з параметрів a, b, res рядок вигляду 'a^b=res' і повертати його.
 * - myPrint() має бути передана в myPow() як параметр і викликана всередині як callback-функція.
 * - функція myPow() як значення, що повертається, приймає результат myPrint().
 * Наприклад:
 * console.log(myPow(3, 4, myPrint)); // 3^4=81
 * console.log(myPow(2, 3, myPrint)); // 2^3=8
 * console.log(myPow(2, 0, myPrint))  // 2^0=1
 * console.log(myPow(2, -2, myPrint)) // 2^-2=0.25
 */

// const myPrint = () => {}
// const myPow = () => {}

function myPrint(a, b, res) {
    return `${a}^${b}=${res}`;
}
function myPow(a, b, callback) {
    function calculate(num, grad) {
        if (grad === 0) {
            return 1;
        }
        if (grad > 0) {
            return num * calculate(num, grad - 1);
        }
        if (grad < 0) {
            return 1 / calculate(num, -grad);
        }
    }
    let cbRes = calculate(a, b);
    return callback(a, b, cbRes);
}


console.log(myPow(3, 4, myPrint)); // 3^4=81
console.log(myPow(2, 3, myPrint)); // 2^3=8
console.log(myPow(2, 0, myPrint)); // 2^0=1
console.log(myPow(2, -2, myPrint)); // 2^-2=0.25


// Arrow Method
const myPrint2 = (x, y, back) => x + '^' + y + "=" + back;
const myPow2 = (x, y, callback2) => {
    const calc = (num2, grade2) => {
        if (grade2 === 0) return 1;
        return grade2 > 0 ? num2 * calc(num2, grade2 - 1)
        : 1 / calc(num2, -grade2);
    };
    let result = calc(x,y);
    return callback2(x, y, result);
};

console.log(myPow2(2, 8, myPrint2)); 
console.log(myPow2(3, 4, myPrint2)); 
console.log(myPow2(5, 0, myPrint2)); 
console.log(myPow2(4, -2, myPrint2)); 

console.log('next task below');

/*
 * #4
 * Створіть функцію myMax(arr), яка як параметр приймає
 * довільний числовий масив і повертає максимальне число з переданого їй масиву.
 * У реалізації функції має бути застосовано метод Math.max() і apply().
 */

const list = [12, 23, 100, 34, 56, 9, 233];
const myMax = function(arr) {
    return Math.max.apply(null, arr);
};

console.log(myMax(list)); // 233

// Arrow Method
const check = [12, 23, 100, 34, 56, 9, 233];
const myMin = (arrMin) => Math.min.apply(Math, arrMin);

console.log(myMin(check));

console.log('next task below');
/*
 * #5
 *
 * Створіть функцію myMul(a, b), яка буде множити числа а і b, повертаючи результат.
 */


const myMul = function(a, b) {
    return a * b;
};
/*
 * Створіть функції myDouble(n), яка приймає один параметр і подвоює його.
 * Використовувати множення або інші математичні операції всередині функції - заборонено, тільки bind() і myMul().
 * Функція повертає результат обчислення.
 */

const myDouble = myMul.bind(null, 2);

console.log(myDouble(3)); // = myMul(2, 3) = 6
console.log(myDouble(4)); // = myMul(2, 4) = 8
console.log(myDouble(5)); // = myMul(2, 5) = 10

// Аналогічним чином створюємо функцію myTriple(n), яка потроює параметр, що приймає, повертаючи результат.

const myTriple = myMul.bind(null, 3);

console.log(myTriple(3)); // = myMul(3, 3) = 9
console.log(myTriple(4)); // = myMul(3, 4) = 12
console.log(myTriple(5)); // = myMul(3, 5) = 15

// Arrow Method (Bad Practice - Ignore `This`)
const myMul2 = (x, y) => x * y;

const myDouble2 = myMul2.bind(null, 5);

console.log(myDouble2(7)); 
console.log(myDouble2(12)); 
console.log(myDouble2(24));

const myTriple2 = myMul2.bind(null, 10);

console.log(myTriple2(7)); 
console.log(myTriple2(12)); 
console.log(myTriple2(24)); 

export { counter, counterFactory, myPow, myPrint, myMax, list, myMul, myDouble, myTriple };