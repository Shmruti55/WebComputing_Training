
// Lab 30: Guess the Number

const secretNumber = 50;
const guessedNumber = 40;

if (guessedNumber === secretNumber) {
    console.log("Correct guess!");
} else if (guessedNumber > secretNumber) {
    console.log("Your guess is greater than the secret number.");
} else {
    console.log("Your guess is less than the secret number.");
}
