// Function scope
// A variable declared inside a function exists only while that function runs.
// Real world: a teacher's notes in a locked drawer. Only the teacher can see them, and only during class.
const squareNum = (num) => {
    let result = num * 2; // Block/Function scope variable
    return result;
};
console.log(squareNum(2)); // 4
// console.log(result); // ReferenceError: result is not defined