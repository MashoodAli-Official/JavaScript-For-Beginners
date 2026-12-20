// The FUNCTIONS are reuseable blocks of code that we can use within same file or outside the file. 
// Functions performing the specific tasks and can be called mutiple times.

// 0️⃣1️⃣ Function Declaration in JS
// Functions can declare once and we can called it multiple times. 
// There are two wasy to declare the function.

// USING FUNCTION EXPRESSION
function functionName(){
    console.log("This is function with function expression");
}
functionName(); // calling the function to see the output

// USING ARROW FUNCTION
const arrowFunction = () =>{
    console.log("This is function with arrow function");
}
arrowFunction(); // calling the function to see the output

// 0️⃣2️⃣ Function Parameters and Arguments
// Parameter: The Placeholder within the functions's definiton.
// Argument: The value will pass to parameter while calling the function.

//Function expression
function newUser(message){ //message = parameter
    console.log(message);
}
newUser("Welcome new user") // "Welcome new user" = argument

// Arrrow function
const theNewUser =(newMessage) =>{ // newMessage = parameter
    console.log(newMessage);
}
theNewUser("Welcome new user") // "Welcome new user" = argument

// 0️⃣3️⃣ Function default parameter
// If no parameter is passed to the function, then the default parameter will be used and its called default parameter.
function theNewActor (message="Welcome"){
    console.log(message)
}
theNewActor();

// Arrow function with default parameter.
const actorName = (nameIs = "Harry") => {
    console.log(nameIs)
}
actorName();

// 0️⃣4️⃣ Return in function
// Return is doing two jobs in a function
// 1: Sends back the value where the function was called. 
// 2: Stops the function right there, after the return code skipped. 
function schoolMarks(Maths, Science){
    return Maths+Science; // sends back the value to totalMarks.
}
const totalMarks = schoolMarks(100,30);
console.log("Total marks =", totalMarks);

// 0️⃣5️⃣ Helper functioon
// Helper function is a small function use by another function.
function multiplicationFunc  (a,b){
    return a*b;
}
function resultFunc (a,b){
    return multiplicationFunc(a,b) + 3;
}
console.log(resultFunc(3,4));

// 0️⃣6️⃣ Anonymous function
// The Anonymous function is without name of the function.
const fullName = function (firstName, lastName){
    return firstName + lastName;
}
console.log(fullName('Harry', ' Potter'))

// 0️⃣7️⃣ Arrow function 
// The short way to write the function with the help of =>
const division = (a,b) =>{
    return (a/b);
}
console.log(division(10,3));

// 0️⃣8️⃣ Refactor arrow function
// If we have single parameter and body return only one line then we can drop the {}
const firstNo = num1 => num1 * 2;
const secNo = num2 => num2 +1;
console.log(firstNo(2)+secNo(2));

// 0️⃣9️⃣ Higher-order function
// A function that takes another function as an argument and returns a function as it's result.

// A normal arrow function: doubles a number
const singleNum = (num) => {
    return num * 2;
};

// Higher-order function: takes a function (fun) and returns a new function
const makeDouble = (fun) => {
    return (num) => {
        return fun(num) * 2;   // run fun first, then double its result
    };
};

const double = makeDouble(singleNum);
console.log(double(2)); // singleNum(2) = 4, then 4 * 2 = 8