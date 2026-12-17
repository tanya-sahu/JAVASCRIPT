//* ======================================
//* ARRAYS IN JAVASCRIPT - Object Data type
//* =====================================

//! Iterable - object where you can use the for-of loop
//! Array-like object - Any object with length property and use indexes to access items
//! Arrays as Objects:  Arrays in JavaScript are a specific type of object that has numeric keys (indices) and a length property. The indices are automatically maintained, and the length property is automatically updated when you add or remove elements from the array.
//! typeof Operator: The typeof operator in JavaScript returns "object" for both arrays and regular objects.

//* JavaScript Array is a data structure that allows you to store and organize multiple values within a single variable. It is a versatile and dynamic object. It can hold various data types, including numbers, strings, objects, and even other arrays. Arrays in JavaScript are zero-indexed i.e. the first element is accessed with an index 0, the second element with an index of 1, and so forth.

//* ======================================
//*  Creating Arrays:
// let arr= [];
// console.log(typeof arr);

//* =====================================

//? Arrays in JavaScript can be created using the Array constructor or with array literals (square brackets []).

//? Using Array constructor
// let fruits = new Array("mango", "orange", "apple", 100);
// console.log(fruits);

// //? Using array literal
// let fruits2 = fruits
// console.log(fruits2);

//? we can also create an empty array

//* ======================================
//*  Accessing Elements:
//* =====================================
//?👉 Accessing Elements:  Array elements are accessed using zero-based indices.

// console.log(fruits[0]);
// console.log(fruits.at(-1), fruits.at(-3), fruits.at(-4));

// //* ======================================
// //*  Modifying Elements:
// //* =====================================
// //?👉  Modifying Elements: You can modify array elements by assigning new values to specific indices.

// fruits[3] = "banana"; // not with at

// fruits[5] = "papaya";

// console.log(fruits);

//* =============================================
//*  Array Traversal / Iterating Over Arrays
//* ============================================
//?👉 Array Traversal / Iterating Over Arrays
//? 1: for of loop , also known as iterable
//* for...of Loop: The for...of loop is used to iterate over the values of an iterable object, such as arrays, strings, or other iterable objects.

// for (let fruit of fruits) {
//   console.log(fruit);
// }

// for (let i = 0; i < fruits.length; i++) {
//   console.log(fruits[i]);
// }
//? 2: for in loop
//* for...in Loop: The for...in loop is used to iterate over the properties (including indices) of an object.

// for (let item in fruits) {
//   // in matlab index
//   console.log(fruits[item]);
// }

// ? 3: forEach Method
//* The arr.forEach() method calls the provided function once for each element of the array.
// The provided function may perform any kind of operation on the elements of the given array.

/**
 * syntax
 *
 * array.forEach(function
 *  callback(currentValue , index , array){
 * / Your Logic Here}
 * , thisValue);
 */

// const myForEachArray = fruits.forEach((currEle , index , arr) => {
//     //console.log(currEle , index , arr);
//     return '${currEle} , ${index}'

// })

// console.log(myForEachArray);

// ? 4: map function
//* map() creates a new array from calling a function for every array element. map()
// does not change the original array.and can chain other array methods as it returns

// fruits.map((currEle , index , arr) => {
//     console.log(currEle , index , arr);

// })

// const myMapArray = fruits.map((currEle , index , arr) => {
//     //console.log(currEle , index , arr);
//     return `${currEle} , ${index}`;

// })

// console.log(myMapArray);

//todo Practice Time
//! write a program to Multiply each element with 2
// const numbers = [1, 2, 3, 4, 5];
// forEach -  Performs an action on each element
// map -  Creates a new array with transformed elements

//* ==========================================================================
//*  How to Insert, Add, Replace and Delete Elements in Array(CRUD) - p1
//* ==========================================================================

//? 👉 How to Insert, Add, Replace and Delete Elements in Array(CRUD)

//? 1: push(): Method that adds one or more elements to the end of an array.returns new length
//? 2: pop(): Method that removes the last element from an array.
//? 3: unshift(): Method that adds one or more elements to the beginning of an array.
//? 4: shift(): Method that removes the first element from an array.

// console.log(fruits.push("gauva"));
// console.log(fruits.pop());
// console.log(fruits.unshift(["gauva" , "grapes" , "litchi"]));
// console.log(fruits.shift());// removes unshift
// console.log(fruits);

//* ==========================================================================
//*  what if, we want to add or remove anywhere in an elements - p2
//* ==========================================================================

//? The splice() method of Array instances changes the contents of an array by removing or replacing existing elements and/or adding new elements in place

//* syntax
//? splice(start, deleteCount, item1, item2, /* …, */ itemN)
// let fruits = ["apple", "orange", "banana", "mango"];

//! what if you want to add the element at the end

// console.log(fruits.splice(fruits.length, 0 , "melon"));// not -1

// console.log(fruits.splice(1 , 2, "gauva" , "litchi") )// return deleted in array
// console.log(fruits);

//todo Challenge time
// 1: Add Dec at the end of an array?
// 2: What is the return value of splice method?
// 3: Update march to March (update)?
// 4: Delete June from an array?

// const months = ["Jan", "march", "April", "June", "July"];

//* =========================================
//*  Searching in an Array
//* =========================================
//?👉  Searching and Filter in an Array

//? For Search we have - indexOf, lastIndexOf & includes
// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

//?1: indexOf Method: The indexOf method returns the first index at which a given element can be found in the array, or -1 if it is not present.
// syntax
// indexOf(searchElement);
// indexOf(searchElement, fromIndex);
// console.log(fruits.indexOf("muskmelon"));
// console.log(fruits.indexOf("muskmelon" , 3));
// console.log(fruits.indexOf("banana" , 2));

//? 2: lastIndexOf Method: The lastIndexOf() method of Array instances returns the
// last index at which a given element can be found in the array, or -1 if it is not present. The array is searched backwards, starting at fromIndex.

// let numbers = [0,1,2,3,4,5,6,7,8,2]
// console.log(numbers.lastIndexOf(2));
// console.log(numbers.lastIndexOf(2,8));// back
// console.log(numbers.indexOf(2,8));// forward

//? 3: The includes method checks whether an array includes a certain element, returning true or false.
// Syntax
// includes(searchElement)
// includes(searchElement, fromIndex)

// console.log(numbers.includes(6));
// console.log(numbers.includes(6 , 9));

//* =========================================
//*  Filter in an Array
//* =========================================
//? Search +  Filter
// const numbers = [1, 2, 3, 4, 5,4, 6, 7, 8,6, 9];

//? 1: find Method: The find method is used to find the first element in an array that satisfies a provided testing function.
// It returns the first matching element or undefined if no element is found.

// const result = numbers.find((currEle , index , arr) => {
//     return currEle > 5;
// })

// console.log(result);

//? 2: findIndex Method: The findIndex() method of TypedArray instances returns the
// index of the first element in a typed array that satisfies the provided testing function.
//  If no elements satisfy the testing function, -1 is returned.
// const result = numbers.findIndex((currEle , index , arr) => {
//     return currEle > 4;
// })

// console.log(result);

//* 3:  filter Method: The filter method creates a new array with all elements that pass the test implemented by the provided function.
// syntax:
//? filter(callbackFn)
//? filter(callbackFn, thisArg)

// const result2 = numbers.filter((currEle) => {
//     return currEle > 4;
// });

// console.log(result2);

// UseCase: In E-commerce website when we want to Remove or delete any product from addToCart page.
//! Ex. le'ts say user wants to delete value 6.
// let value = 6;
// // const numbers = [1, 2, 3, 4, 6, 5, 6, 7, 8, 9];

// const result = numbers.filter((currEle) => {
//   return currEle != value;
// });

// console.log(result);

// Practice time
// !Example 2: Filtering Products by Price
// const products = [
//   { name: "Laptop", price: 1200 },
//   { name: "Phone", price: 800 },
//   { name: "Tablet", price: 300 },
//   { name: "Smartwatch", price: 150 },
// ];
// // Filter products with a price less than or equal to 500

// const filteredProducts = products.filter((currEle) => {
//   return currEle.price <= 500;
// });

// console.log(filteredProducts);

// //! Filter unique values
// const numbers = [1,2,3,2,4,6,4,9,9];

// const uniqueNumbers = numbers.filter((currEle, index, arr) => {
//   const firstIndex = arr.indexOf(currEle, index + 1);
//   const lastIndex = arr.lastIndexOf(currEle, index - 1);

//   if (index == 0) {
//     return firstIndex == -1;
//   }

//   if (index == arr.length - 1) {
//     return lastIndex == -1;
//   }

//   return firstIndex == -1 && lastIndex == -1;
// });

// console.log(uniqueNumbers);

// console.log(new Set(numbers));
// console.log(...new Set(numbers));
// console.log(numbers.sort());
// console.log(numbers);




//* =========================================
//*  How to Sort and Compare an Array
//* =========================================
//? How to Sort and Compare an Array
//? Sorting an Array: The sort method sorts the elements of an array in place and returns the sorted array. By default, it sorts elements as strings.

// Compare method

// numbers.sort((a, b) => b-a);

// // if(a>b) return 1 => switch order
// // if(a<b) return -1 keep

// console.log(numbers);


// const fruit1s = ["Banana", "Apple", "Orange", "Mango"];
// fruit1s.sort((a, b) => b-a);
// console.log(fruit1s);




//* =========================================
//*  Very Important Array Methods
//* =========================================

//? Map(), Filter(), Reduce(),
// map() creates a new array from calling a function for every array element.
// map() does not execute the function for empty elements.
// map() does not change the original array.

//? Map(), Reduce(), Filter()
// map() creates a new array from calling a function for every array element.
// map() does not execute the function for empty elements.
// map() does not change the original array.

// Original array of numbers
//  const numbers = [1, 2, 3, 4, 5];

// // Using map to square each number and create a new array
// const squaredNumbers = numbers.map((currEle) => currEle*currEle);
// console.log(squaredNumbers);


 /*2:Using the map method, write a function that takes an array of 
numbers and returns a new array where each number is squared, but 
only if it's an even number */

// const squaredNumbers2 = numbers.map((currEle) => {

//     if(currEle % 2 == 0){
//         return currEle*currEle;
//     }
// }).filter((currEle) => currEle != undefined);

// const squaredNumbers3 = numbers.filter((currEle) => {

//     if(currEle % 2 == 0){
//         return currEle*currEle;
//     }
// });
// console.log(squaredNumbers2);
// console.log(squaredNumbers3);


/**3:Using the map method, write a function that takes an array of 
names and returns a new array where each name is prefixed with "Mr”.  */

// const names = ["Ayush" , "Aryan" , "Vaibhav" , "Shreyan"];
// const newNames = names.map((currEle) => "Mr " + currEle);
// console.log(newNames);

// 
// 


//? Reduce method
// The reduce method in JavaScript is used to accumulate or reduce an array to a single value. It iterates over the elements of an array and applies a callback function to each element, updating an accumulator value with the result. The reduce method takes a callback function as its first argument and an optional initial value for the accumulator as the second argument.
// syntax
// array.reduce(function callback(accumulator, currentValue, index, array) {
//   // Your logic here
//   // Return the updated accumulator value
// }, initialValue);

// callback: A function that is called once for each element in the array.
// accumulator: The accumulated result of the previous iterations.
// currentValue: The current element being processed in the array.
// index (optional): The index of the current element being processed.
// array (optional): The array reduce was called upon.
// initialValue (optional): An initial value for the accumulator. If not provided, the first element of the array is used as the initial accumulator value.


/**Write a JavaScript function that calculates the total price of items 
in a shopping cart. The function should take an array of item prices 
as input and return the total price. */


const products = [
  { name: "Laptop", price: 1200 },
  { name: "Phone", price: 800 },
  { name: "Tablet", price: 300 },
  { name: "Smartwatch", price: 150 },
];

const totalPrice = products.reduce((accum , currEle) => {
     return accum+currEle.price;
}, 0)

console.log(totalPrice);





