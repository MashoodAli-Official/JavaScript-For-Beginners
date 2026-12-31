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

// 0️⃣5️⃣ Array properties and Methods
// All Array properties and methods in JavaScript
// Property = information about the array (no brackets)
// Method   = an action you perform on the array (with brackets)
const newFruits = ['Apple', 'Mango', 'Banana', 'Mango'];

// ---------- PROPERTY ----------
// 1. length: how many items the array has
console.log('length:', newFruits.length); // 4

// ---------- ADDING & REMOVING (changes the original array) ----------
// 2. push(): add item(s) to the END, returns new length
const a1 = ['A', 'B'];
console.log('push:', a1.push('C'), a1); // 3 ['A', 'B', 'C']

// 3. pop(): remove the LAST item, returns it
const a2 = ['A', 'B', 'C'];
console.log('pop:', a2.pop(), a2); // C ['A', 'B']

// 4. shift(): remove the FIRST item, returns it
const a3 = ['A', 'B', 'C'];
console.log('shift:', a3.shift(), a3); // A ['B', 'C']

// 5. unshift(): add item(s) to the START, returns new length
const a4 = ['B', 'C'];
console.log('unshift:', a4.unshift('A'), a4); // 3 ['A', 'B', 'C']

// 6. splice(start, deleteCount, ...items): remove/insert/replace anywhere
const a5 = ['A', 'B', 'C', 'D'];
const removed = a5.splice(1, 2, 'X'); // from index 1, remove 2 items, insert 'X'
console.log('splice:', removed, a5); // ['B', 'C'] ['A', 'X', 'D']

// ---------- COPYING & COMBINING (original array stays the same) ----------
// 7. slice(start, end): copy part of the array (end is NOT included)
console.log('slice:', ['A', 'B', 'C', 'D'].slice(1, 3)); // ['B', 'C']

// 8. concat(): join arrays into a new array
console.log('concat:', [1, 2].concat([3, 4], 5)); // [1, 2, 3, 4, 5]

// 9. join(): turn items into one string
console.log('join:', ['H', 'T', 'M', 'L'].join('-')); // H-T-M-L

// 10. flat(depth): flatten nested arrays
console.log('flat:', [1, [2, [3]]].flat(2)); // [1, 2, 3]

// 11. flatMap(fn): map, then flatten one level
console.log('flatMap:', [1, 2].flatMap(n => [n, n * 10])); // [1, 10, 2, 20]


// ---------- SEARCHING ----------
// 12. indexOf(item): first position of item, or -1
console.log('indexOf:', fruits.indexOf('Mango')); // 1

// 13. lastIndexOf(item): last position of item, or -1
console.log('lastIndexOf:', fruits.lastIndexOf('Mango')); // 3

// 14. includes(item): true/false if item exists
console.log('includes:', fruits.includes('Kiwi')); // false

// 15. find(fn): first item that passes the test
console.log('find:', [5, 12, 8].find(n => n > 10)); // 12

// 16. findIndex(fn): position of first item that passes the test
console.log('findIndex:', [5, 12, 8].findIndex(n => n > 10)); // 1

// 17. at(index): get item; negative index counts from the end
console.log('at:', ['A', 'B', 'C'].at(-1)); // C

// ---------- CHECKING ----------
// 18. some(fn): true if AT LEAST ONE item passes
console.log('some:', [1, 5, 9].some(n => n > 8)); // true

// 19. every(fn): true if ALL items pass
console.log('every:', [1, 5, 9].every(n => n > 0)); // true

// 20. Array.isArray(value): true if value is an array
console.log('isArray:', Array.isArray([1, 2]), Array.isArray('hi')); // true false

// ---------- LOOPING & TRANSFORMING ----------
// 21. forEach(fn): run code for each item (returns nothing)
['Red', 'Green'].forEach((color, i) => console.log('forEach:', i, color));

// 22. map(fn): build a NEW array by changing each item
console.log('map:', [1, 2, 3].map(n => n * 2)); // [2, 4, 6]

// 23. filter(fn): build a NEW array of items that pass the test
console.log('filter:', [1, 2, 3, 4].filter(n => n % 2 === 0)); // [2, 4]

// 24. reduce(fn, start): combine all items into ONE value
console.log('reduce:', [1, 2, 3, 4].reduce((sum, n) => sum + n, 0)); // 10

// 25. sort(): sort the ORIGINAL array (default: as text!)
const nums = [10, 2, 33];
console.log('sort (text):', [...nums].sort());              // [10, 2, 33]
console.log('sort (numbers):', [...nums].sort((a, b) => a - b)); // [2, 10, 33]

// 26. reverse(): reverse the ORIGINAL array
console.log('reverse:', [1, 2, 3].reverse()); // [3, 2, 1]

// 27. fill(value, start, end): replace items with one value
console.log('fill:', new Array(3).fill(0)); // [0, 0, 0]

// 28. copyWithin(target, start, end): copy part of array inside itself
console.log('copyWithin:', [1, 2, 3, 4, 5].copyWithin(0, 3)); // [4, 5, 3, 4, 5]

// ---------- ITERATORS (return iterator objects) ----------
// 29. keys(): indexes
console.log('keys:', [...['a', 'b'].keys()]); // [0, 1]

// 30. values(): items
console.log('values:', [...['a', 'b'].values()]); // ['a', 'b']

// 31. entries(): [index, item] pairs
console.log('entries:', [...['a', 'b'].entries()]); // [[0,'a'], [1,'b']]

// ---------- CREATING ----------
// 32. Array.from(): make an array from something array-like or iterable
console.log('Array.from:', Array.from('hi')); // ['h', 'i']

// 33. Array.of(): make an array from the values you pass
console.log('Array.of:', Array.of(7, 8)); // [7, 8]

// ---------- NEWER NON-CHANGING METHODS (ES2023) ----------
// 34. toSorted(): sorted COPY (original unchanged)
console.log('toSorted:', [3, 1, 2].toSorted()); // [1, 2, 3]

// 35. toReversed(): reversed COPY
console.log('toReversed:', [1, 2, 3].toReversed()); // [3, 2, 1]

// 36. with(index, value): COPY with one item replaced
console.log('with:', [1, 2, 3].with(0, 9)); // [9, 2, 3]

// 37. toSpliced(): splice on a COPY
console.log('toSpliced:', [1, 2, 3].toSpliced(1, 1)); // [1, 3]


// 0️⃣6️⃣ Nested Array
// Array inside the array.
const grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
console.log(grid[1][2]); // 6

const fruitCart = [['Apple','Orange','Grapes'], ['Banana','Apple','Orange']];
console.log(fruitCart[1][0]); // 