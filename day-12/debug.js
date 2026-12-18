function calculatePrice(price, quantity) {
    const total = price * quantity;
    const discount = total * 0.1;
    const finalPrice = total - discount;

    return finalPrice;
}

const result1 = calculatePrice(100, 2);
const result2 = calculatePrice(200, 3);

console.log(result1);
console.log(result2);