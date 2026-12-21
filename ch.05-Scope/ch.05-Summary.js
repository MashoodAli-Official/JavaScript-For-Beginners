// 0️⃣1️⃣ Block and scope
// What's the Block in JS?
// The Code within side of {} curly brackets like functions, loops or conditions.

// What's the scope in JS?
// In JS the SCOPE defines the accessibility and visibility of variables in the code.
// There are three types of scopes : 1-GLOBAL, 2-FUNCTION SCOPE, 3-BLOCK SCOPE.

// 0️⃣2️⃣ Global scope
// The variables which are declared outside {} can be accessed anywhere in the code.
// Real world: a notice on the main wall of a school. Everyone can read it.
var userName = "Harry"; // this outside declared variable can be access anywhere in the code.
const lecture = () =>{
    return `This ${userName} student attend the lecture`;
}
console.log(lecture());

// 0️⃣3️⃣ Function scope
// A variable declared inside a function exists only while that function runs.
// Real world: a teacher's notes in a locked drawer. Only the teacher can see them, and only during class.
const squareNum = (num) => {
    let result = num * 2; // Block/Function scope variable
    return result;
};
console.log(squareNum(2)); // 4
// console.log(result); // ReferenceError: result is not defined
 
// 0️⃣4️⃣ Block scope
// In JS the let and const variables only accessible within the IF or LOOP code block. Var dose not support it.
if (true){
    let message = "Hello universe."; // Block scope with let keyword
    // console.log(message); //Hello universe.
}
// console.log(message); //ReferenceError: message is not defined

// 0️⃣5️⃣ Scope pollution
// When there are too many global scope variables and there values can be hallucinated with variables. 
// When many variables live in global scope, they can clash or be changed by any code.
let stuName = "Ron"; // global scope varible
const StudentName = () =>{
    stuName = "Harry"; // Variable polluted here
}
StudentName(); //
console.log(stuName);