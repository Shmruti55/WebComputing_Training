
// Lab 42: Simple Login Checker

const correctUsername = "admin";
const correctPassword = "12345";

const enteredUsername = "admin";
const enteredPassword = "12345";

if (
    enteredUsername === correctUsername &&
    enteredPassword === correctPassword
) {
    console.log("Login Successful!");
} else {
    console.log("Invalid Credentials!");
}
