
// Lab 45: Array of Numbers

const numbers = [12, 45, 23, 67, 34, 89, 56, 10, 78, 90];

let sum = 0;
let largest = numbers[0];

for (let i = 0; i < numbers.length; i++) {
    console.log("Number:", numbers[i]);

    sum += numbers[i];

    if (numbers[i] > largest) {
        largest = numbers[i];
    }
}

const average = sum / numbers.length;

console.log("Sum:", sum);
console.log("Average:", average);
console.log("Largest Number:", largest);
