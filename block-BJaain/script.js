console.log(this.document === document); // true

// ------------

console.log(this === window); //true

// ------------

var myFunction = function () {
  console.log(this);
};
myFunction(); // Window {window: Window, self: Window, document: document, name: '', location: Location, …}

// ------------

function f1() {
  "use strict";
  return this;
}
console.log(f1() === window); //false

// ------------

function foo() {
  console.log("Simple function call");
  console.log(this === window);
}

foo(); //Simple function call
// true

// ------------

// This for IIFE
(function () {
  console.log("Anonymous function invocation");
  console.log(this === window);
})();
//Anonymous function invocation
//true

// ------------

var myObject = {};
myObject.someMethod = function () {
  // console.log(this);
};
myObject.someMethod(); //{someMethod: ƒ}

// ------------

function Person(fn, ln) {
  this.firstName = fn;
  this.lastName = ln;

  this.displayName = function () {
    console.log(`Name: ${this.firstName} ${this.lastName}`);
  };
}

let person1 = new Person("John", "Reed");
person1.displayName(); // Name: John Reed
// let person2 = new Person("Paul", "Adams");
person2.displayName(); // Paul Adams

// ------------

function foo() {
  "use strict";
  console.log("Simple function call");
  console.log(this === window);
}

let user = {
  count: 10,
  foo: foo,
  foo1: function () {
    console.log(this === window);
  },
};

user.foo(); // simple function call  false
let fun1 = user.foo1;
fun1(); // true
user.foo1(); // false

// ------------

this.x = 9;
var obj = {
  x: 81,
  getX: function () {
    return this.x;
  },
};

obj.getX(); // 81

var retrieveX = obj.getX;
retrieveX(); // 9

var boundGetX = retrieveX.bind(obj);
boundGetX(); // 81

// ------------

function Person(fn, ln) {
  this.firstName = fn;
  this.lastName = ln;

  this.displayName = function () {
    console.log(`Name: ${this.firstName} ${this.lastName}`);
  };
}

let person = new Person("John", "Reed");
person.displayName(); // Name: John Reed
let person2 = new Person("Paul", "Adams");
person2.displayName(); // Paul Adams

person.displayName.call(person2);

// ------------

const a = {
  a: "a",
};
const obj = {
  getThis: () => this,
  getThis2() {
    return this;
  },
};
obj.getThis3 = obj.getThis.bind(obj);
obj.getThis4 = obj.getThis2.bind(obj);

// Window {0: Window, window: Window, self: Window, document: document, name: '', location: Location, …}
obj.getThis();

// Window {0: Window, window: Window, self: Window, document: document, name: '', location: Location, …}
obj.getThis.call(a);
//******************** Arrow functions ignore call / apply / bind.

// {getThis: ƒ, getThis2: ƒ, getThis3: ƒ, getThis4: ƒ}
obj.getThis2();

// {a: 'a'}
obj.getThis2.call(a);

// Window {0: Window, window: Window, self: Window, document: document, name: '', location: Location, …}
obj.getThis3();

// {getThis: ƒ, getThis2: ƒ, getThis3: ƒ, getThis4: ƒ}
obj.getThis4();

// -------------

let person4 = {
  name: "Jay",
  greet: function () {
    console.log("hello, " + this.name);
  },
};

person.greet(); // hello, Jay

let greet = person.greet;
greet(); // hello,

// -------------

let name = "Jay Global";
let person3 = {
  name: "Jay Person",
  details: {
    name: "Jay Details",
    print: function () {
      return this.name;
    },
  },
  print: function () {
    return this.name;
  },
};
console.log(person3.details.print()); // Jay Details
console.log(person3.print()); // Jay Person

let name1 = person3.print;
let name2 = person3.details;

console.log(name1()); // none
console.log(name2.print()); // Jay Details

// --------

let outerFn = function () {
  let n = 5;
  console.log(innerItem);
  let innerFn = function () {
    let innerItem = "inner";
    console.log(n);
  };
  return innerFn;
};

outerFn()();
// inner item is not defined

let object = {
  data: [1, 2, 3],
  dataDouble: [1, 2, 3],
  double: function () {
    console.log("this inside of outerFn double()");
    console.log(this);
    return this.data.map(function (item) {
      // Important rule: for regular functions, this depends on how the function is called.
      // ✅ So this inside that function is the global object:
      // window in browsers
      // global in Node.js

      // **************** JavaScript does not automatically bind this for callback functions.

      console.log(this); // Window {0: Window, window: Window, self: Window, document: document, name: '', location: Location, …}
      return item * 2;
    });
  },
  doubleArrow: function () {
    console.log("this inside of outerFn doubleArrow()");
    console.log(this);
    return this.dataDouble.map((item) => {
      // Arrow functions do not have their own this; they always use the this from where they were defined (lexical this).
      console.log(this); // {data: Array(3), dataDouble: Array(3), double: ƒ, doubleArrow: ƒ}
      return item * 2;
    });
  },
};

object.double();
object.doubleArrow();

// --------------

let bobObj = {
  name: "Bob",
};

function print() {
  return this.name;
}

let printNameBob = print.bind(bobObj);
console.log(printNameBob()); // Bob

// -------------------


let obj1 = {
  data: [1, 2, 3],
  printFirstData: function () {
    if (this.data.length) return this.data[0];
  },
};

let obj2 = {
  data: [4, 5, 6],
  printSecondData: function () {
    if (this.data.length > 1) return this.data[1];
  },
};

let getSecondData = obj2.printSecondData.bind(obj1);
console.log(getSecondData()); // 2 beccause .bind(obj1) creates a new function where this is permanently set to obj1.

//-----------------

const call0 = {
  caller: "mom",
  says: function () {
    console.log(`Hey, ${this.caller} just called.`);
  },
};

call0.says(); // Hey, mom just called.

// -----------------

const call97 = {
  caller: "mom",
  says: function () {
    console.log(`Hey, ${this.caller} just called.`);
  },
};

let newCall6 = call97.says;

newCall(); // Hey, undefined just called.

//  -----------------

function anotherCaller() {
  console.log(`${this.caller} called, too!`);
}

const call = {
  caller: "mom",
  anotherCaller: anotherCaller,
  says: function () {
    console.log(`Hey, ${this.caller} just called.`);
  },
};

let newCall = call.anotherCaller;

newCall(); // undefined called, too!

