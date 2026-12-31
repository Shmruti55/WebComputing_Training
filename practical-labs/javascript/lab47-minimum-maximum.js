
// Lab 47: Find the Minimum and Maximum

const numbers = [34, 12, 89, 5, 67, 23, 91, 18];

let minimum = numbers[0];
let maximum = numbers[0];

for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] < minimum) {
        minimum = numbers[i];
    }

    if (numbers[i] > maximum) {
        maximum = numbers[i];
    }
}

console.log("Smallest Number:", minimum);
console.log("Largest Number:", maximum);
