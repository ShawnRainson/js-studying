const users = [
    {
        name: "Alex",
        age: 25,
        address: {
            city: "London"
        }
    },
    {
        name: "John",
        age: 30,
        address: {
            city: "Paris"
        }
    }
];

const newUsers = structuredClone(users);

newUsers[0].name = "Michael";
newUsers[1].address.city = "Berlin";

console.log(users);
console.log(newUsers);
//Здесь нужно глубокое копирование так как есть вложенные списки