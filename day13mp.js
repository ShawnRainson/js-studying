const originalProfile = {
    name: "Alex",
    age: 25,
    settings: {
        theme: "dark",
        notifications: true
    },
    address: {
        city: "London",
        country: "UK"
    }
};

const copyProfile = structuredClone(originalProfile);

copyProfile.name = "John";
copyProfile.settings.theme = "light";
copyProfile.settings.notifications = false;
copyProfile.address.city = "Berlin";

console.log(originalProfile);
console.log(copyProfile);