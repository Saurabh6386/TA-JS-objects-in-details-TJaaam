// 1. Create a class name `Stack` with the following data and methods. Also implement a `length` getter method.

// Data:

// - `stack`

// Methods:

// - `push`: will accept a value and add to the stack. Stack adds data at the end
// - `pop`: will delete the last element (max index) of the stack
// - `peek`: can accept and optional parameter. Will display the element at the given index(passed as argument). If nothing is passed display the last element (last index)
// - `reverse`: will reverse all the elements of the stack and return the reversed stack
// - `isEmpty`: returns `true` if the stack is empty and `false` if the stack has any data.
// - `displayStack`: returns all the data in stack in string format

// Getter

// - `length`: returns the current length of the stack.

class Stack {
  constructor() {
    this.stack = [];
  }

  push(value) {
    this.stack.push(value);
  }

  pop(value) {
    this.stack.pop();
  }
  peek(indx = 0) {
    return this.stack[indx];
  }
  reverse() {
    for (let i = 0; i < this.stack.length / 2; i++) {
      let temp = this.stack[i];
      this.stack[i] = this.stack[this.stack.length - 1 - i];
      this.stack[this.stack.length - 1 - i] = temp;
    }
    return this.stack;
  }
  isempty() {
    if (this.stack.length < 1) {
      return true;
    } else {
      return false;
    }
  }
  displaystack() {
    let str = "";
    this.stack.forEach((elm) => {
      str += elm;
    });
    return str;
  }

  get length() {
    return this.stack.length;
  }
}

// ##test
let myStack = new Stack();
myStack.push("One");
myStack.push("Two");
console.log(myStack.length); // 2
console.log(myStack.peek(1)); // "Two"
console.log(myStack.peek(0)); // "One"
console.log(myStack.reverse()); // ['Two', 'One']
console.log(myStack.displaystack()); // 'Two One'
myStack.pop();
console.log(myStack.length); // 1
console.log(myStack.peek()); // 'Two'
console.log(myStack.isempty()); // false
myStack.pop();
console.log(myStack.isempty()); // true

// Data:

// - `queue`

// Methods:

// - `enqueue`(item): Adds the item at the end of the queue
// - `dequeue`: Removes an item from the top of the queue
// - `peek`: can accept and optional parameter. Will display the element at the given index(passed as argument). If nothing is passed display the first element from top (index 0)
// - `isEmpty`: returns `true` if the stack is empty and `false` if the stack has any data.
// - `displayQueue`: returns all the data in stack in string format

// Getter

// - `length`: returns the current length of the stack.

class Queue {
  constructor() {
    this.queue = [];
  }
  enqueue(item) {
    this.queue.push(item);
  }
  dequeue() {
    this.queue.shift();
  }
  peek(indx = 0) {
    return this.queue[indx];
  }
  isempty() {
    return this.queue.length ? false : true;
  }
  displayQueue() {
    return this.queue.join('');
  }
  get length(){
    return this.queue.length
  }
}

// test
let atmQueue = new Queue();
atmQueue.enqueue("Aman");
atmQueue.enqueue("John");
atmQueue.enqueue("Rohan");
console.log(atmQueue.displayQueue()); // "Aman John Rohan"
console.log(atmQueue.length); // 3
console.log(atmQueue.peek()); // "Aman"
console.log(atmQueue.peek(1)); // "John"
atmQueue.dequeue();
console.log(atmQueue.length); // 2
console.log(atmQueue.peek()); // 'John'
console.log(atmQueue.isempty()); // false
atmQueue.dequeue();
atmQueue.dequeue();
console.log(atmQueue.isempty()); // true
