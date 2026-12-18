//Задание 1
function getUserName(user) {
    if (!user) {
        throw new Error("User not found!");
    } else if (user.name === "") {
        throw new Error("Name is missing!");
    }
    console.log(user.name);
}

try {
    getUserName({ name: "Alex" });
    getUserName(null);
    getUserName({ age: 25 });
} catch (error) {
    console.log(`${error}`);
}//Почему не выкидывает вторую ошибку я не знаю

//Задание 2
function divide(a, b) {
    if (typeof a != "number" || typeof b != "number") {
        throw TypeError("One of two parameteres is not number!");
    } else if (b === 0) {
        throw new Error("Division by zero!");
    }
    return a / b;
}

try {
    console.log(divide(10, 2));
    console.log(divide(10, 0));
    //console.log(divide("10", 2));
} catch (error) {
    console.log(error);
}//TypeError почему-то не выводит

//Задание 3
try {
    console.log("Starting...");
    throw new Error("Something went wrong");
} catch {
    console.log("Error");
} finally {
    console.log("Operation finished");
}


