
// Lab 23: Type Conversion

let numberString = "25";

console.log("Original value:", numberString);
console.log("Original type:", typeof numberString);

let convertedNumber = Number(numberString);
console.log("After conversion:", convertedNumber);
console.log("After conversion type:", typeof convertedNumber);

console.log("After adding 10:", convertedNumber + 10);

let numberValue = 100;
let convertedString = String(numberValue);

console.log("Converted string:", convertedString);
console.log("Converted string type:", typeof convertedString);
