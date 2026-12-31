
// Lab 35: Working with Arrays

const numbers = [45, 12, 89, 34, 67, 23];

const ascending = [...numbers].sort((a, b) => a - b);
const descending = [...numbers].sort((a, b) => b - a);

console.log("Original Array:", numbers);
console.log("Ascending Order:", ascending);
console.log("Descending Order:", descending);
console.log("Position of 89:", numbers.indexOf(89));
console.log("Includes 34:", numbers.includes(34));
console.log("Total Elements:", numbers.length);
