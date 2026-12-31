
// Lab 38: Arrow Functions

const addNumbers = (a, b) => a + b;

const checkEvenOdd = (number) =>
    number % 2 === 0 ? "Even" : "Odd";

const greet = (name) => "Hello, " + name + "!";

console.log("Sum:", addNumbers(10, 20));
console.log("Number Check:", checkEvenOdd(7));
console.log(greet("Amit"));
