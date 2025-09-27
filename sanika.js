// // conditionExamples.js

// // Example 1: if statement
// let age = 20;
// if (age >= 18) {
//     console.log("You are an adult.");
// }

// // Example 2: if-else statement
// let number = 7;
// if (number % 2 === 0) {
//     console.log("The number is Even.");
// } else {
//     console.log("The number is Odd.");
// }

// // Example 3: if-else if ladder (grading system)
// let marks = 75;
// if (marks >= 90) {
//     console.log("Grade: A+");
// } else if (marks >= 75) {
//     console.log("Grade: A");
// } else if (marks >= 50) {
//     console.log("Grade: B");
// } else {
//     console.log("Grade: Fail");
// }

// // Example 4: switch statement (day of week)
// let day = 3;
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
//         console.log("Invalid day number");
// }

// // Example 5: ternary operator (shorthand if-else)
// let score = 45;
// let result = (score >= 50) ? "Pass" : "Fail";
// console.log("Result:", result);

// // Example 6: check positive, negative or zero
// let x = -5;
// if (x > 0) {
//     console.log("Positive number");
// } else if (x < 0) {
//     console.log("Negative number");
// } else {
//     console.log("Zero");
// }

// // Example 7: largest of two numbers
// let a = 10, b = 20;
// if (a > b) {
//     console.log("a is larger");
// } else if (b > a) {
//     console.log("b is larger");
// } else {
//     console.log("Both are equal");
// }

// // Example 8: largest of three numbers
// let p = 15, q = 25, r = 10;
// if (p >= q && p >= r) {
//     console.log("p is largest");
// } else if (q >= p && q >= r) {
//     console.log("q is largest");
// } else {
//     console.log("r is largest");
// }

// // Example 9: leap year check
// let year = 2024;
// if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
//     console.log(year + " is a Leap Year");
// } else {
//     console.log(year + " is Not a Leap Year");
// }

// // Example 10: vowel or consonant
// let ch = "e";
// if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") {
//     console.log(ch + " is a vowel");
// } else {
//     console.log(ch + " is a consonant");
// }

// // Example 11: check eligibility to vote
// let personAge = 16;
// if (personAge >= 18) {
//     console.log("Eligible to vote");
// } else {
//     console.log("Not eligible to vote");
// }

// // Example 12: simple calculator using switch
// let num1 = 10, num2 = 5;
// let operator = "+";
// switch (operator) {
//     case "+":
//         console.log("Sum =", num1 + num2);
//         break;
//     case "-":
//         console.log("Difference =", num1 - num2);
//         break;
//     case "*":
//         console.log("Product =", num1 * num2);
//         break;
//     case "/":
//         console.log("Quotient =", num1 / num2);
//         break;
//     default:
//         console.log("Invalid operator");
// }


