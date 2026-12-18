const nameField = document.querySelector("#name");
const ageField = document.querySelector("#age");
const resultField = document.querySelector("#result");
const button = document.querySelector("#checkButton");

function validateUser(name, age) {
    if (name.trim() === "") {
        throw new Error("Name is required");
    }

    if (typeof age !== "number" || !Number.isFinite(age)) {
        throw new TypeError("Age must be a number");
    }

    if (age < 18) {
        throw new Error("User must be at least 18");
    }

    return "User is valid";
}

button.addEventListener("click", () => {
    const name = nameField.value;
    const rawAge = ageField.value.trim();
    const age = rawAge === "" ? NaN : Number(rawAge);

    let status;

    try {
        resultField.textContent = validateUser(name, age);
        status = "Valid";
    } catch (error) {
        resultField.textContent = error.message;
        status = "Invalid";
    }

    console.table([
        {
            name: name,
            age: rawAge,
            status: status
        }
    ]);
});