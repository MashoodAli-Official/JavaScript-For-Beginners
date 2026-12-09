// 0️⃣1️⃣ - Variables in JAVASCRIPT
// A variable is a labled box that hold a value. The lable is the name and the value what inside. 

var actor = 'Harry';
console.log(actor); // Harry
// Can redeclare and change the value.
var actor = 'Ron';
console.log(actor); // Ron

// 0️⃣2️⃣ - Let in JAVASCRIPT
let age = 25;
console.log(age); // 25
age = 30; // Cannot redeclare but can change the value.
console.log(age); // 30

// 0️⃣3️⃣ - Const in JAVASCRIPT
const name = 'Mashood Ali';
console.log(name); // Mashood Ali
// Cannot redeclare and cannot change the value.

// There are total three ways to declare the variables in JavaScript.
// 1: var - Can change value and can be redeclared. Var was using in old Javascript version(ES5).
// 2: let - Can change the value but cannot redeclare. Let is using when you have to change the value of the variables. 
// 3: const - Cannot change the value and cannot redeclare. Const is using when you don't want to change the value of the variables.

// 0️⃣4️⃣ - Arithimetic Operators in JAVASCRIPT
let a = 10; // Addition (+)
a ++;
console.log(a); // 11

let b = 10; // Subtraction (-)
b --;
console.log(b); // 9

let c = 10; // Multiplication (*)
c *= 2;
console.log(c); // 20

let d = 10; // Division (/)
d /= 2;
console.log(d); // 5

let e = 10; // modulus (%)
e %= 3;
console.log(e); // 1

// 0️⃣5️⃣ - Assignment Operators in JAVASCRIPT
// In JavaScript, the assignment operator are use to assign the values to variables and modify the existing values of variables.
let f = 10;
f += 1; // same as f =  f + 1 -> 11
console.log(f); // 11

f -= 1; // same as f = f - 1 -> 10
console.log(f); // 10

 f **= 2; // same as f = f ** 2 -> 100
console.log(f); // 100

f /= 2; // same as f = f / 2 -> 50
console.log(f); // 50

f %= 3; // same as f = f % 3 -> 2
console.log(f); // 2

// 0️⃣6️⃣ - Concatenation in JAVASCRIPT;
const firstName = 'Mashood';
const lastName = 'Ali';
const fullName = firstName + ' ' + lastName; // Concatenation
console.log(fullName); // Mashood Ali

// 0️⃣7️⃣ - String interpolation in JAVASCRIPT 
// String interpolation is a feature to embed expression directly into string lietrals.
console.log(`Hello, my name is ${fullName}`); // Hello, my name is Mashood Ali

// 0️⃣8️⃣ - Type of operator in JAVASCRIPT
console.log(typeof fullName); // string
console.log(typeof f); // number
console.log(typeof true); // boolean
console.log(typeof undefined); // undefined
console.log(typeof null); // object
console.log(typeof {}); // object
console.log(typeof []); // object

// 0️⃣9️⃣ - String properties in JAVASCRIPT
// length is property not the method, the rest are methods.
// operator: no dots or brackets.
// method: dots with and brackets.
// property: dots without brackets.
const actorName = 'Harry Potter';
console.log(actorName.length); // 12
console.log(actorName.charAt(0)); // H
console.log(actorName.indexOf('P')); // 6
console.log(actorName.toUpperCase()); // HARRY POTTER