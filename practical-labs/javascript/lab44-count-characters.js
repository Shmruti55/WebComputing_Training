
// Lab 44: Count Characters

const sentence = "JavaScript is interesting";
const letterToCount = "a";

let letterCount = 0;
let spaceCount = 0;

for (let i = 0; i < sentence.length; i++) {
    if (sentence[i] === letterToCount) {
        letterCount++;
    }

    if (sentence[i] === " ") {
        spaceCount++;
    }
}

console.log("Sentence:", sentence);
console.log("Total Characters:", sentence.length);
console.log("Occurrences of letter a:", letterCount);
console.log("Number of Spaces:", spaceCount);
