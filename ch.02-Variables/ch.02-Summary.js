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