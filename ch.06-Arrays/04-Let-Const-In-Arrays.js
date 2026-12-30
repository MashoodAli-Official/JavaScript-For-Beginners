// Let and const work the same way with any value, arrays included

// Let scope
let  myName = "Harry Potter";
console.log(myName); // Harry Potter
// we can change the value of myName if it is declared with let
myName = "Ron Weasley";
console.log(myName); // Ron Weasley

//Const scope
const myName2 = "Harry Potter";
console.log(myName2); // Harry Potter
// we can NOT change the value of myName2 because it is declared with const
// myName2 = "Ron Weasley"; // TypeError: Assignment to constant variable.