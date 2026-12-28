// 0️⃣1️⃣ Arrray Introduction
// Array is a list in square [] brackets, with items separated by commas. it can hold any type of data. 
const fruits = ["Apple", 22, true];
console.log(fruits);

// 0️⃣2️⃣ Array elements access
// Every element has the position in the array called index. We can access the element by calling there index number using square brackets.
// The index number starting from 0 (zero).
const actorNames = ["Harry", "Ron", "Hermione"];
console.log(actorNames[0]); //Harry
console.log(actorNames[2]); //Hermione

// 0️⃣3️⃣ Update array element
// We can update any element in the array while using the index numnber.
let newDevice = ["Macbook", "Hp Laptop", "Dell Laptop", 'Asus Laptop'];
console.log(newDevice); // ['Macbook', 'Hp Laptop', 'Dell Laptop', 'Asus Laptop']
newDevice[2] = "Lenovo";
console.log(newDevice);

// 0️⃣4️⃣ Let Const in Array
// const locks the label (the variable), not the box (the array's contents). Think of the array as a box, and the variable name as a sticker on the box.
// const: the sticker can't move to another box, but you can change what's inside the box
const shoppingList = ["milk", "eggs"];
shoppingList.push("bread");    // OK: adds to the same box
shoppingList[0] = "juice";     // OK: changes an item in the same box
console.log(shoppingList);     // ["juice", "eggs", "bread"]
// shoppingList = ["tea"];     // Error: TypeError, you can't put the sticker on a new box

// let: the sticker can be moved to a new box and can be change what's inside
let weekend = ["Sat", "Sun"];
weekend = ["Fri", "Sat", "Sun"];  // OK: a brand new array replaces the old one
console.log(weekend);              // ["Fri", "Sat", "Sun"]
