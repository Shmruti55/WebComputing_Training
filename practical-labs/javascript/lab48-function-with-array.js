
// Lab 48: Function with an Array

function calculateTotal(numbers) {
    let total = 0;

    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }

    return total;
}

const firstArray = [10, 20, 30];
const secondArray = [5, 15, 25, 35];

console.log("First Array Total:", calculateTotal(firstArray));
console.log("Second Array Total:", calculateTotal(secondArray));
