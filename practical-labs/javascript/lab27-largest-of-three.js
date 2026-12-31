
// Lab 27: Largest of Three Numbers

const first = 45;
const second = 89;
const third = 67;

if (first === second && second === third) {
    console.log("All three numbers are equal.");
} else if (first >= second && first >= third) {
    console.log("Largest number:", first);
} else if (second >= first && second >= third) {
    console.log("Largest number:", second);
} else {
    console.log("Largest number:", third);
}
