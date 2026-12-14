// Truthy and Falsy Assignment operator, use to determine if a value is truthy or falsy.
// The JavaScript needs a true and flase answer using &&, || , ! and if it converts any value into boolean. 
// The values which becomes false are called falsy and other the values are true or truthy

// The FALSY values are,
// false
// 0
// "" empty string 
// null 
// undefined.
// NaN

// The everything else is called TRUTHY,The TRUTHY values are,
// "0" // string with 0
// -1 
// " " // string with space
// [] // empty array
// {} // empty object
// function(){} // empty function

// check values with !!
// "Harry" is a non-empty string, so it's truthy.
// First !: truthy becomes true, then flips to false.
// Second !: flips false back to true.
// Result: true
console.log(!! "Harry"); // true
console.log(!! ""); // false


// in the given below example, if the userName is empty, then the displayName will be 'Anonymous User'
let userName = '';
let displayName = userName || 'Anonymous User';
console.log(displayName); // Anonymous User

// in the given below example, if the userAge is empty, then the displayAge will be 18
let userAge = 22;
let displayAge = userAge || 18;
console.log(displayAge); // 22

// Check with if (condition)
if ("New user") console.log("Welcome"); // true
// "hello" is a non-empty string, so it's truthy.
// The if treats it as true.
// The block runs and prints runs.
if ("") console.log("Welcome"); // false
// "" is an empty string, so it's falsy.
// The if treats it as false.
// The block does not run and nothing prints.