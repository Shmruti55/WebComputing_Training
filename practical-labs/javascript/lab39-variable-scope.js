
// Lab 39: Variable Scope

const globalVariable = "I am a global variable";

function demonstrateScope() {
    const localVariable = "I am a local variable";

    console.log(globalVariable);
    console.log(localVariable);
}

demonstrateScope();

// Uncommenting the next line causes a ReferenceError:
// console.log(localVariable);

let age = 20;
age = 21;

const country = "India";

console.log("Updated Age:", age);
console.log("Country:", country);
