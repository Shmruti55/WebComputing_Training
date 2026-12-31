
// Lab 40: Student Object

const student = {
    name: "Rahul",
    age: 21,
    city: "Mumbai",
    course: "Computer Science",
    marks: 85
};

console.log("Name:", student.name);
console.log("Age:", student.age);
console.log("City:", student.city);
console.log("Course:", student.course);
console.log("Marks:", student.marks);

student.marks = 92;
student.email = "rahul@example.com";

console.log("Updated Student Object:", student);
