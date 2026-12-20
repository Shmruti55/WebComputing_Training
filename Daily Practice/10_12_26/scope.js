// let name = "Shmruti"
// function greet() {
//     console.log("hello" + " " + name)
// }
// greet()



// function greet() {
//     let name = "Shmruti"
// }
// greet()
// console.log("hello" + " " + name)



// function add(num1, num2){
//     let b = num2;
//     let a = num1;
//     let ans = a + b
//     return ans;
// }
// // add(5,8)
// let result = add(8,5);
// // console.log(add(8,5));
// // console.log(result)
// console.log(a);
// console.log(b);



// let name ="Shmruti";
// if(name =="Shmruti"){
//     let lastname ="Patro";
//     console.log(lastname);
// }


// let age = 16;
// if(age>18){
//     console.log("you are eligble to vote");
// }
// else{
//     console.log("you are not eligible to vote");
// }


// let marks=65;
// if(marks>=90){
//     console.log("A+ grade");
// }
// else if(marks>=80){
//     console.log("A grade")
// }
// else if(marks>=70){
//     console.log("B grade")
// }
// else{
//     console.log("Fail")
// }


// let username="abc"
// let password=12365;
// if(username=="abc"){
//     if(password===12345){
//         console.log("login successfull")
//     }
//     else{
//         console.log("login fail")
//     }
// }
// else{
//     console.log("invalid user")
// }

// let day = "s";
// switch (day) {
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wednesday");
//         break;
//     case 4:
//         console.log("Thursday");
//         break;
//     case 5:
//         console.log("Friday");
//         break;
//     case 6:
//         console.log("Saturday");
//         break;
//     case 7:
//         console.log("Sunday");
//         break;
//     default:
//         console.log("Invalid credentials")
// }

// and operator

// let user = "xyz"
// let password = "1234";
// if (user === "xyz" && password == 1234) {
//     console.log("login successfull")
// }
// else {
//     console.log("login fail")
// }


// or Operator

// let age = 25;
// let isStudent = false;
// if (age>=60 || isStudent===true) {
//     console.log("your eligible for discount")
// }
// else {
//     console.log("no discount")
// }



// not operator

// let is_available =true;
// if(!is_available){
//     console.log("product is not available")
// }

// let is_available="true";
// if(is_available !=true){
//     console.log("Not Available");
// }
// else{
//     console.log("available");

// }



// forloop
// for(let i=1; i<=10; i++){
//     console.log(i)
// }


// forloop even no 
// for(let i=0; i<=20;i+=2){
//     console.log(i)
// }

// forloop reverse order 
// for(let i=10; i>=1; i--){
//     console.log(i)
// }


// sum of whole no till 10
// let sum=0;

// // for(let i=0; i<11; i++)
// for(let i=0; i<11; i+=2){
//     sum=sum+i
// }
// console.log(sum)


// while loop
// let num=3;
// while(num<=10){
//     console.log(num);
//     num++;
//     break;
// }

// continue
for (let i = 1; i <= 10; i++) {
    if (i === 5 || i === 8) {
        continue;
    }
    console.log(i);
}

// exception handling
// let x = 10;
// try{
//     console.log(y);
// }
// catch(error){
//     console.log("an error has occured, below are the details");
//     console.log(error.name);
// }

// let a=3;
// let b=0;
// try{
//     let result = a/b;
//     console.log(result);
// } catch(error){
//     console.log("an error has occured, below are the details");
//     console.log(error.name);
// }

let filename = "abc.txt";
try {
    if (filename.endsWith("txt")) {
        throw new Error("file format not supported")
    }
} catch (error) {
    console.log(error.name)
    console.log(error.message)
}