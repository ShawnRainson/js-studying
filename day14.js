//Задание 1. Предскажи результат
function outer() {
    let number = 10;

    return function() {
        number += 5;
        return number;
    };
}

const fn = outer();

console.log(fn()); //15
console.log(fn()); //20
console.log(fn()); //25

//Задание 2. Два независимых замыкания
function createMultiplier(multiplier) {
    return function(number) {
        return number * multiplier;
    };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log(double(10));//20
console.log(triple(10));//30
console.log(double(5));//10

//Задание 3. Найди ошибку
function createUser() {
    let name = "Alex";

    return {
        changeName(newName) {
            name = newName;
        },

        getName() {
            return name;
        }
    };
}

const user = createUser();

user.changeName("John");

console.log(user.name);//инкапсуляция
console.log(user.getName());//А вот через метод можно

//Задание 4. Исправь цикл
for (let i = 0; i < 3; i++) {
    setTimeout(function() {
        console.log(i);
    }, 1000);
};

for (let i = 0; i < 3; i++) {
    function showNum() {
        console.log(i);
    }

    setTimeout(showNum, 1000);
}

//Задача повышенной сложности
function createCounter() {
    let count = 0;

    return {
        increment() {
            count++;
            return count;
        },

        decrement() {
            count--;
            return count;
        },

        getValue() {
            return count;
        }
    };
}

const counter1 = createCounter();
const counter2 = createCounter();

counter1.increment();
counter1.increment();
counter2.increment();

console.log(counter1.getValue());
console.log(counter2.getValue()); 

//Мини-проект — банковский счёт
function createBankAccount(initialBalance) {
    return {
        deposit(amount) {
            if (amount <= 0) {
                throw new Error("Amount cannot be negative or zero!");
            }
            initialBalance += amount;
            return initialBalance;
        },

        withdraw(amount) {
            if (amount <= 0) {
                throw new Error("You cannot withdrow negative or zero amount!");
            } else if (amount > initialBalance) {
                throw new Error("Amount cannot be more than balance!");
            }
            initialBalance -= amount;
            return initialBalance;
        },

        getBalance() {
            return initialBalance;
        }
    };
}

const account = createBankAccount(1000);

account.deposit(500);
account.withdraw(200);

console.log(account.getBalance());