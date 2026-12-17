// 0️⃣1️⃣ If Statement in JS
let a = 10;
if(a > 5){
    console.log("a is greater than 5");
};

// 0️⃣2️⃣ If-Else Statement in JS
let b =10;
if(b > 5){
    console.log("b is greater than 5");
}else{
    console.log("b is less than or equal to 5");
};

// 0️⃣3️⃣ Comparison Statement in JS
// There are multiple comparison operators in JS.
// less than <
// Greate than >
// less than or equal to <=
// Greater than or equal to >=
// Equal to ==
// Not equal to !=
// Strictly equal to ===
// Strictly not equal to !==
let c = 10;
let d = 20;
if(c === d){
    console.log("c is equal to d");
}else{
    console.log("c is not equal to d");
}

// 0️⃣4️⃣ Logical operators in JS
// Logical operators are used to combine multiple conditions in JS.
// There are three logical operators in JS.
// && operator (AND) : both conditions must be true.
// || operator (OR) : At least one condition must be true.
// ! operator (NOT) : Flips the boolean value, TRUE or FALSE.
let studentName = "Harry";
let age = 18;
if (studentName === "Harry" && age >= 18) {
  console.log("Welcome");  // both true
}
if (age < 13 || age > 60) {
  console.log("Discount");  // at least one true
} 
if (!(age < 18)) {
  console.log("Adult");     // NOT flips the result
}

// 0️⃣5️⃣ Truthy and Falsy Assignment operator
// This is use to determind the statement is true or false.
// If the statement is true then it will return the first value otherwise it will return the second value.
// Check the values with ||
let userName = '';
let displayName = userName || 'Guest User';
console.log(displayName); // Guest User

// Check the values with !!
console.log(!!"My name is Harry"); // true
console.log(!!""); // false

// Check with if (condition)
if ("New user") console.log("Welcome"); // true
// "hello" is a non-empty string, so it's truthy.
// The if treats it as true.
// The block runs and prints runs.
if ("") console.log("Welcome"); // false
// "" is an empty string, so it's falsy.
// The if treats it as false.
// The block does not run and nothing prints.

// 0️⃣6️⃣ Ternary Operator in JS
// The ternary operator is a short form of the IF-ELSE statement. It is used to assign a value to a variable based on some condition.
const isLoggedIn = true;
const message = isLoggedIn ? "Welcome back!" : "Please log in.";
console.log(message); // Output: Welcome back!

let myNo=-3;
let newResult =  myNo > 0 ? "Positive" : myNo < 0 ? "Negative" : "Zero";
console.log(newResult); // Output: Positive

// 0️⃣7️⃣ If Else IF Statement in JS
let playerAge = 22;
if (playerAge <= 17) {
    console.log("Player can't play in the match.");
} else if (playerAge >= 18 && playerAge <= 49) {
    console.log("Player can play in the match.");
} else {
    console.log("Player is old for this match.");
}

// 0️⃣8️⃣ Switch Statement in JS
// The switch statement is used to perform different actions based on different conditions. It is an alternative to using multiple if-else statements.
let carBudget = 25000;
switch (true) {
    case (carBudget < 20000):
        console.log("You can buy a used car.");
        break;
    case (carBudget >= 20000 && carBudget <= 40000):
        console.log("You can buy a new car.");
        break;
    case (carBudget > 40000):
        console.log("You can buy a luxury car.");
        break;
    default:
        console.log("Invalid budget.");
}