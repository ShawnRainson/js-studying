//Задание 1. Примитивы
let x = 100;
let y = x;

y = 200;

console.log(x);//100
console.log(y);//200

//Задание 2. Ссылки
const product1 = {
    title: "Phone",
    price: 500
};

const product2 = product1;

product2.price = 700;

console.log(product1.price); //700
console.log(product2.price); //700 так как это ссылки

//Задание 3. Мутация или нет?
const arr = [1, 2, 3];
arr.push(4);//мутация

const arr = [1, 2, 3];
const newArr = [...arr, 4];//иммутабельность

const arr = [1, 2, 3];
const newArr = arr.slice();
newArr[0] = 100;//мутация

//Задание 4. Поверхностная копия
//Задание 5. Глубокая копия
const user1 = {
    name: "Alex",
    settings: {
        theme: "dark"
    }
};

const user2 = structuredClone(user1);

user2.settings.theme = "light";

console.log(user1.settings.theme);
console.log(user2.settings.theme);

