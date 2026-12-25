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
// In Javascript we can get the new value with let but not with Const because not allow to change the value. 
const list = [1, 2];
list.push(3);   // OK: changing the contents
console.log(list);
// list = [9];  // TypeError: can't reassign a const
