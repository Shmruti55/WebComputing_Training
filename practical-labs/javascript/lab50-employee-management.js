
// Lab 50: Simple Employee Management

const employees = [
    {
        name: "Amit",
        age: 25,
        department: "IT",
        salary: 40000
    },
    {
        name: "Priya",
        age: 28,
        department: "HR",
        salary: 50000
    },
    {
        name: "Rahul",
        age: 30,
        department: "Finance",
        salary: 60000
    }
];

let totalSalary = 0;
let highestPaidEmployee = employees[0];

for (let i = 0; i < employees.length; i++) {
    console.log("Employee Details:", employees[i]);
    console.log("Employee Name:", employees[i].name);

    totalSalary += employees[i].salary;

    if (employees[i].salary > highestPaidEmployee.salary) {
        highestPaidEmployee = employees[i];
    }
}

console.log("Total Salary:", totalSalary);
console.log("Highest Paid Employee:", highestPaidEmployee.name);
console.log("Highest Salary:", highestPaidEmployee.salary);
