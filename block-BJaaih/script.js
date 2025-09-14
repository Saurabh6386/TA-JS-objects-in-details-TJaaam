/*
1. Create a function named `myMap` and add the method to `Array.prototype`.
`myMap` will behave similar to how the `Array.map` works. To test the implementation use the code below.
*/

// myMap function goes here
Array.prototype.myMap = function (cb) {
  let finalarr = [];
  for (let i = 0; i < this.length; i++) {
    let elm = this[i];
    finalarr.push(cb(elm, i, this));
  }
  return finalarr;
};

// Test the myMap function you created above
let numbers = [1, 5, 6, 8, 9];
let words = "quick brown fox jumped over a lazy dog".split(" ");
let doubleNum = numbers.myMap(function (num = 1) {
  return num * 2 - 1;
});

let capitalWords = words
  .myMap(function (word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
  })
  .join(" ");
console.log(doubleNum); // it should be [1, 9, 11, 15, 17]
console.log(capitalWords); // it should be 'Quick Brown Fox Jumped Over A Lazy Dog'

/*
2. Add a method named `myFilter` to Array.prototype. myFilter should behave similar to Array.filter.
After adding the function test it using the code below.
*/

// You code goes here
Array.prototype.myFilter = function (cb) {
  let result = [];
  for (let i = 0; i < this.length; i++) {
    let elm = this[i];
    if (cb(elm)) {
      result.push(elm);
    }
  }
  return result;
};

let even = numbers.myFilter(function (num) {
  return num % 2 === 0;
});

let filteredWords = words
  .myFilter(function (word) {
    return word.length > 3;
  })
  .join(" ");
console.log(even); // it should be [6, 8]
console.log(filteredWords); // it should be 'quick brown jumped over lazy';

// 3. Add a method named `shuffle` to Array.prototype. Using the method shuffle will return a
// new array and in the new array the index of the elements will be shuffled (randomly reorders).
// Make sure it does not the changes the original array.

// // You code goes here

Array.prototype.shuffle = function () {
  let newarr = [...this];

  newarr.sort(() => Math.random() - 0.5);
  return newarr;
};

// // Test to check the shuffle method (It will return different output every time you call)
console.log(numbers.shuffle());
console.log(numbers.shuffle());
console.log(words.shuffle());
console.log(words.shuffle());

// /*
// 4. Add a method named `unique` to Array.prototype. Using the method will return a
// new array and it should only contain unique elements in the array.
// Unique means no element should come multiple times.
// */

// // You code goes here

Array.prototype.unique = function () {
  let newarr = [];
  for (let i = 0; i < this.length; i++) {
    let isdup = false;
    for (let j = 0; j < newarr.length; j++) {
      if (this[i] === newarr[j]) {
        isdup = true;
        break;
      }
    }
    if (!isdup) {
      newarr.push(this[i]);
    }
  }

  return newarr;
};

// // Test to check the shuffle method (It will return different output every time you call)
let num = [1, 2, 3, 4, 2, 3, 6, 7, 7];
let strings = "helloworld".split("");

console.log(num.unique()); // [1, 2, 3, 4, 6, 7]
console.log(strings.unique()); // ['h', 'e', 'l', 'o', 'w', 'r', 'd']

// /*
// 5. Add a method named `intersection` to Array.prototype. The method intersection will accept an array and returns a new
// array that will contain only element that is common in both the array.
// */

// // You code goes here

Array.prototype.intersection = function (arr) {
  let newarr = [];
  for (let i = 0; i < this.length; i++) {
    let elm = this[i];
    for (let j = 0; j < arr.length; j++) {
      if (elm === arr[j]) {
        newarr.push(elm);
        break;
      }
    }
  }
  return newarr;
};

// // // Test to check the shuffle method (It will return different output every time you call)
console.log(num.intersection([2, 7, 11, 32])); // [2, 7]
console.log(strings.intersection("heyworld".split(""))); // ['h', 'e', 'o', 'w', 'r', 'l', 'd']

/*
6. Add a method named `chunk` to Array.prototype. The method chunk will accept one parameter `length`
and split the array into groups the length of size. If array can't be split evenly, the final
chunk will be the remaining elements. `length` should default to 1.
*/

// You code goes here

Array.prototype.chunk = function (len) {
  console.log(this);
  let newarr = [];

  for (let i = 0; i < this.length; i += len) {
    let arr = [];
    for (let j = i; j < len + i && j < this.length; j++) {
      arr.push(this[j]);
    }
    newarr.push(arr);
  }
  return newarr;
};

// Test to check the shuffle method (It will return different output every time you call)
console.log(num.chunk(2)); // [[1, 2], [3, 4], [2, 3], [6, 7], [7]]
console.log(num.chunk(1)); // [[1], [2], [3], [4], [2], [3], [6], [7], [7]]
console.log(strings.chunk(3)); // [['h', 'e', 'l'], ['l', 'o', 'w'], ['o', 'r', 'l'], ['d']]
