// 0️⃣1️⃣ - Console Log
// Console log is a function used to print values in JAVSCRIPT.
console.log('Hello Universe'); // Hello Universe
console.log(10); // 10
console.log(true); // true
console.log(null); // null
console.log(undefined); // undefined

// 0️⃣2️⃣ - Comments in JAVASCRIPT
// Comments i s an JAVSCRIPT function which is used to explaing any code snippet. Comments are ignored by JAVASCRIPT Engine, Browser OR IDE.
// There are two types of comments in JAVASCRIPT, single line comment and multi line comment.
// Single line comment
// Multi line comment
/* This is a multi line comment in JAVASCRIPT.
   This is the second line of the multi line comment. */

// 0️⃣3️⃣ - Data types in JAVASCRIPT
// Data types are module in JAVSCRIPT which is used to store different types of values in variables.
// There are total two types of DataTypes, Primitve DataTypes and Non-Primitive DataTypes.
// Primitve DataTypes are Number, Boolean, String, Null, undefined and Symbol.
// Non-Primitive DataTypes are Object, Array and Function.

// 0️⃣4️⃣ - Arthimatic operators in JAVASCRIPT
// This is use tto apply arthimatic operations in Javascript.
// There are total 6 types of arthimatic opeartors. 

// Addtion operator (+) is use to add two or more number or strings.
console.log(10+20); // 30
console.log('My name is ' + 'Mashood Ali'); // My name is Mashood Ali

// Subtraction operator (-) is use to subtract two or more number.
console.log(20-10); // 10

// Multiplication operator (*) is use to multiply two or more number.
console.log(10*20); // 200

// Division operator (/) is use to divide two or more number.
console.log(20/10); // 2

// Modulus operator (%) is use to get the remainder of two or more number.
console.log(20%10); // 0
console.log(21%10); // 1

// Exponentiation operator (**) is use to get the power of two or more number.
// NOTE: The Exponentiation operator is introduced in ES7
console.log(2**3); // 8

// 0️⃣5️⃣ - String concatenation in JAVASCRIPT
// String concatenation is use to join two or more string in Javascript.
console.log('I love to learn' + ' Javascript'); // I love to learn Javascript


// 0️⃣6️⃣ - Methods in JAVASCRIPT
// A function that  belongs to an object is called a method. Methods are used to perform actions on objects. In JAVASCRIPT, methods are defined as properties of an object that hold a function as their value.
const car = {
  start: function () {
    console.log("Car started");
  }
};
car.start();

// 0️⃣7️⃣ - Built-in methods in JAVASCRIPT
// Built-in methods are the methods that are already defined in JAVASCRIPT. These methods are used to perform actions on objects. In JAVASCRIPT, built-in methods are defined as properties of an object that hold a function as their value.
const str = "Hello World";
console.log(str.toUpperCase()); // HELLO WORLD
console.log(str.toLowerCase()); // hello world
console.log(str.length); // 11
console.log(str.indexOf("World")); // 6
console.log(str.slice(0, 5)); // Hello 