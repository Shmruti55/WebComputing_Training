# **JavaScript - Core Fundamentals Practical Labs (21-50)**

**Instructions:**

- Use Node.js to execute your programs.

- Create a separate `.js` file for each lab.

- Use `console.log()` to display output.

- Use meaningful variable and function names.

- Attempt each lab independently before referring to the hints.

## **Practical Labs**

### **Lab 21: Personal Information**

Create a program that stores and displays the following information:

- Full name

- Age

- City

- Is a student (true/false)

Display each value along with its data type.

### **Lab 22: Basic Calculator**

Create two variables containing numbers.

Perform and display the results of:

- Addition

- Subtraction

- Multiplication

- Division

- Modulus (remainder)

Also, display whether the first number is greater than the second number.

### **Lab 23: Type Conversion**

Create a variable containing a number as a string, such as `"25"`.

- Display its original data type.

- Convert it into a number.

- Add 10 to the converted value.

- Display the result and its data type.

Also, convert a number into a string and display its data type.

### **Lab 24: Shopping Bill**

Create variables for:

- Product name

- Product price

- Quantity

Calculate the total price.

If the total is ₹1,000 or more, apply a 10% discount. Otherwise, no discount is applied.

Display the product name, quantity, original amount, discount, and final amount.

### **Lab 25: Student Result**

Create variables to store a student's name and marks in three subjects.

- Calculate the total marks.

- Calculate the average marks.

- Check whether the student has passed or failed (minimum average of 40).

- Display the student's name, total, average, and result.

### **Lab 26: Number Checker**

Create a program that accepts a number stored in a variable and checks:

- Whether it is positive, negative, or zero.

- Whether it is even or odd.

- Whether it is greater than 100.

Display the results using appropriate messages.

### **Lab 27: Largest of Three Numbers**

Create three number variables.

Use conditional statements to identify and display the largest number.

Also, handle the situation where all three numbers are equal.

### **Lab 28: Multiplication Table**

Store a number in a variable.

Use a loop to display its multiplication table from 1 to 10.

### **Lab 29: Number Sequences**

Use loops to perform the following:

- Print numbers from 1 to 20.

- Print all even numbers between 1 and 50.

- Calculate the sum of numbers from 1 to 100.

### **Lab 30: Guess the Number**

Store a secret number in a variable.

Create another variable representing a guessed number.

Check whether the guess is:

- Correct

- Greater than the secret number

- Less than the secret number

Display an appropriate message.

### **Lab 31: String Operations**

Create a variable containing your full name.

Perform the following operations:

- Display the total number of characters.

- Display the name in uppercase.

- Display the name in lowercase.

- Display the first character.

- Display the last character.

- Check whether the name contains a particular letter.

### **Lab 32: Working with Sentences**

Create a variable containing a sentence.

Perform the following:

- Display the sentence.

- Check whether it contains a particular word.

- Replace one word with another.

- Remove any unnecessary spaces at the beginning and end.

- Display the sentence in uppercase.

### **Lab 33: Favourite Things**

Create an array containing five of your favourite movies, games, or programming languages.

Perform the following:

- Display the entire array.

- Display the first and last elements.

- Display the total number of elements.

- Change one element.

- Add a new element to the array.

- Display the updated array.

### **Lab 34: Shopping List**

Create an array containing five grocery items.

Perform the following operations:

- Add an item to the end.

- Add an item to the beginning.

- Remove the last item.

- Remove the first item.

- Check whether a particular item exists.

- Display the final shopping list and its length.

### **Lab 35: Working with Arrays**

Create an array containing the following numbers:

`[45, 12, 89, 34, 67, 23]`

Perform the following operations:

- Display the numbers in ascending order.

- Display the numbers in descending order.

- Find the position of a particular number.

- Check whether the array includes a particular number.

- Display the total number of elements.

### **Lab 36: Functions - Basic Calculations**

Create separate functions to perform the following operations:

- Add two numbers.

- Subtract two numbers.

- Multiply two numbers.

- Divide two numbers.

Each function should accept two parameters and return the calculated result.

Call each function and display its result.

### **Lab 37: Functions with Conditions**

Create a function called `checkEligibility()` that accepts a person's age.

- If the age is 18 or above, return `"Eligible"`.

- Otherwise, return `"Not Eligible"`.

Call the function with different age values and display the results.

### **Lab 38: Arrow Functions**

Rewrite the following functions using arrow function syntax:

- A function that accepts two numbers and returns their sum.

- A function that accepts a number and returns whether it is even or odd.

- A function that accepts a name and returns a greeting message.

Call each arrow function and display the results.

### **Lab 39: Variable Scope**

Create a program demonstrating the difference between global and local variables.

- Declare a variable outside a function.

- Declare another variable inside the function.

- Access both variables inside the function.

- Try accessing the local variable outside the function.

Also, create variables using `let` and `const` and observe the difference when attempting to reassign their values.

### **Lab 40: Student Object**

Create an object representing a student with the following properties:

- Name

- Age

- City

- Course

- Marks

Perform the following:

- Display each property individually.

- Update the student's marks.

- Add a new property called `email`.

- Display the updated object.

### **Lab 41: Object with Methods**

Create an object representing a bank account with the following properties:

- Account holder name

- Account number

- Balance

Add the following methods:

- `deposit()` - accepts an amount and adds it to the balance.

- `withdraw()` - accepts an amount and subtracts it from the balance if sufficient funds are available.

- `displayBalance()` - displays the current balance.

Call the methods and observe how the balance changes.

### **Lab 42: Simple Login Checker**

Create variables to store a username and password.

Create another set of variables representing the entered username and password.

Check whether both credentials match.

- Display a successful login message if both match.

- Otherwise, display an invalid credentials message.

### **Lab 43: Calculate Factorial**

Create a program that calculates the factorial of a number.

For example, the factorial of 5 is:

`5 × 4 × 3 × 2 × 1 = 120`

Use a loop to calculate and display the factorial.

### **Lab 44: Count Characters**

Create a variable containing a sentence.

Count and display the following:

- Total number of characters.

- Number of occurrences of a particular letter.

- Number of spaces.

Use a loop to examine the characters individually.

### **Lab 45: Array of Numbers**

Create an array containing ten numbers.

Use a loop to:

- Display each number.

- Calculate the sum of all numbers.

- Calculate the average.

- Identify the largest number.

Display all the results.

### **Lab 46: Array of Names**

Create an array containing five student names.

Use a loop to display each name with its position in the array.

For example:

```         
1. Amit
2. Ajay
3. Rahul
```

Also, display the total number of students.

### **Lab 47: Find the Minimum and Maximum**

Create an array containing the following numbers:

`[34, 12, 89, 5, 67, 23, 91, 18]`

Find and display the smallest and largest numbers without using `.sort()`.

### **Lab 48: Function with an Array**

Create a function called `calculateTotal()` that accepts an array of numbers.

The function should:

- Calculate the sum of all numbers.

- Return the total.

Call the function with different arrays and display the results.

### **Lab 49: Product Inventory**

Create an object representing a product with the following properties:

- Product name

- Price

- Available stock

Perform the following:

- Display the product details.

- Check whether the product is in stock.

- Update the available stock.

- Display the updated product details.

### **Lab 50: Simple Employee Management**

Create an array containing three employee objects.

Each employee should have the following properties:

- Name

- Age

- Department

- Salary

Perform the following:

- Display the details of all employees using a loop.

- Display the name of each employee.

- Calculate the total salary of all employees.

- Find and display the employee with the highest salary.

# **Hints and Guidance**

Use these hints when you get stuck. They provide direction without giving away the complete solutions.

21. **Lab 21:** Use `const` or `let` to declare variables. Use strings for names and cities, numbers for age, and booleans for student status. Use `typeof` to identify the data type of each variable.

22. **Lab 22:** Use arithmetic operators: `+`, `-`, `*`, `/`, `%`. Use `>` to compare the two numbers. Display each result using `console.log()`.

23. **Lab 23:** Use `Number()` to convert a string into a number and `String()` to convert a number into a string. Use `typeof` before and after conversion to observe the difference.

24. **Lab 24:** Calculate the total using price multiplied by quantity. Use an `if-else` statement to check whether the total is at least 1,000. Calculate the discount by multiplying the total by `10 / 100` and subtract it from the original total.

25. **Lab 25:** Add all three subject marks to calculate the total. Divide the total by three to calculate the average. Use an `if-else` statement to check whether the average is at least 40.

26. **Lab 26:** Use `if`, `else if`, and `else` to check positive, negative, or zero. Use the modulus operator `%` to check whether a number is even or odd. Use a separate condition to check whether the number is greater than 100.

27. **Lab 27:** Use comparison operators to compare the three values. Combine conditions using the logical AND operator `&&`. Use `else if` to handle other possibilities and `else` when all three numbers are equal.

28. **Lab 28:** Use a `for` loop. Start the counter at 1 and continue until 10. Multiply the stored number by the counter in each iteration.

29. **Lab 29:** Use a `for` loop to print numbers from 1 to 20. Use the modulus operator `%` to identify even numbers. Create a variable initialized to zero to store the running sum and add each number inside the loop.

30. **Lab 30:** Store the secret number and guessed number in separate variables. Use `if`, `else if`, and `else` to compare the two values. Use `===` to check whether both numbers are equal.

31. **Lab 31:** Use `.length` to find the number of characters. Use `.toUpperCase()` and `.toLowerCase()` to change the case. Use indexing to access individual characters. Remember that indexing starts at zero. Use `length - 1` to access the last character. Use `.includes()` to check whether a particular letter exists.

32. **Lab 32:** Use `.includes()` to search for a word, `.replace()` to replace a word, and `.trim()` to remove unnecessary spaces at the beginning and end. Use `.toUpperCase()` to convert the sentence to uppercase. Remember that string methods generally return a new string rather than modifying the original.

33. **Lab 33:** Create an array using square brackets `[]`. Use array indexing to access individual elements. Use `.length` to find the number of elements. Assign a new value to an element using its index. Use `.push()` to add an element to the end.

34. **Lab 34:** Use `.push()` to add an element at the end, `.unshift()` to add an element at the beginning, `.pop()` to remove the last element, and `.shift()` to remove the first element. Use `.includes()` to check whether an item exists.

35. **Lab 35:** Use `.sort()` with `(a, b) => a - b` to sort numbers in ascending order. Use `(a, b) => b - a` for descending order. Use `.indexOf()` to find the position of an element and `.includes()` to check whether a number exists. Use `.length` to count the elements. Remember that `.sort()` modifies the original array. You can use `[...numbers]` to create a copy before sorting.

36. **Lab 36:** Use the `function` keyword to declare a function. Pass values through parameters. Use `return` to send the calculated result back. Call a function by writing its name followed by parentheses and passing the required arguments.

37. **Lab 37:** Define a function using the `function` keyword. Accept age as a parameter. Use an `if-else` statement inside the function and `return` to send the appropriate message back.

38. **Lab 38:** Declare an arrow function using `const`. Use the `=>` operator between the parameters and function body. For a single expression, you can use implicit return without writing `return`. For multiple statements, use curly braces `{}` and explicitly write `return`.

39. **Lab 39:** A variable declared outside a function is accessible inside that function. A variable declared inside a function is generally accessible only within that function. Variables declared with `let` can be reassigned, whereas variables declared with `const` cannot. Try using `let` and `const` inside different blocks to observe block scope.

40. **Lab 40:** Create an object using curly braces `{}`. Define properties using key-value pairs. Access properties using dot notation, such as `student.name`. Update a property by assigning a new value. Add a new property using dot notation.

41. **Lab 41:** Create an object with properties and methods. A method is a function defined as a property of an object. Use `this.balance` to access the balance property from within an object method. Use `this.balance += amount` to add money and `this.balance -= amount` to subtract money. Use an `if` condition inside `withdraw()` to prevent withdrawals exceeding the available balance.

42. **Lab 42:** Use the strict equality operator `===` to compare the entered username and password with the stored credentials. Use the logical AND operator `&&` to ensure both conditions are satisfied.

43. **Lab 43:** Initialise a variable to `1` to store the factorial result. Use a `for` loop to multiply it by each number from 1 up to the given number. Remember that the factorial of zero is also 1.

44. **Lab 44:** Use `.length` to find the total characters. Use a `for` loop to access each character using its index. Use an `if` condition to check whether a character matches the letter you want to count. Check for spaces using `" "`.

45. **Lab 45:** Use a `for` loop to access each array element. Maintain a variable to calculate the running sum. Initialise another variable with the first array element to track the largest number. Divide the final sum by the array length to calculate the average.

46. **Lab 46:** Use a `for` loop to iterate through the array. Use the loop counter to display the position and the array index to access the corresponding name. Remember that array indexing starts at zero, but displayed positions usually start at one.

47. **Lab 47:** Initialise two variables using the first array element, one for the minimum and another for the maximum. Use a loop to compare each element and update these variables whenever a smaller or larger value is found.

48. **Lab 48:** Define a function with an array parameter. Initialise a total variable to zero. Use a loop to add each array element to the total. Return the final total.

49. **Lab 49:** Create an object using key-value pairs. Access properties using dot notation, such as `product.price`. Use an `if-else` statement to check whether the stock is greater than zero. Update the stock by assigning a new value.

50. **Lab 50:** Create an array of objects using square brackets `[]`. Each object represents an employee. Use a loop to access each employee's properties. Maintain a variable for the total salary and another variable to track the employee with the highest salary. Use conditional statements to update the highest-paid employee when necessary.