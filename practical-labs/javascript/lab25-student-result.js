
// Lab 25: Student Result

const studentName = "Rahul";
const subject1 = 75;
const subject2 = 65;
const subject3 = 80;

const totalMarks = subject1 + subject2 + subject3;
const averageMarks = totalMarks / 3;

let result;

if (averageMarks >= 40) {
    result = "Pass";
} else {
    result = "Fail";
}

console.log("Student Name:", studentName);
console.log("Total Marks:", totalMarks);
console.log("Average Marks:", averageMarks);
console.log("Result:", result);
