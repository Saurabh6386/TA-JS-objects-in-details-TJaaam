// Create a function createUser that accepts name and age and returns a new object with those properties.
// Add a method named sayHello inside the object created above. When called it should alert Welcome {user}. Replace {user} with the name of the user.

const usermethod = {
  sayHello: function () {
    return `Welcome ${this.name}`;
  },
};

// function createUser(name, age) {
//   return {
//     name: name,
//     age: age,
//   };
// }

// Use the data (name, age) of two different person to create the object using createUser. Store the returned value in personOne and personTwo.

// let personOne = createUser("Alice", 25);
// let personTwo = createUser("Bob", 30);

// console.log(personOne);
// console.log(personTwo);

// Change the code inside createUser in such a way that the methods sayHello doesn't have to be in all object. Use the prototypal nature. (Hint Object.create())

// function createUser(name, age) {
//   let user = Object.create(usermethod);
//   user.name = name;
//   user.age = age;

//   return user;
// }

// Convert the createUser function into Pseudoclassical pattern of object creation. Use F.prototype to store the methods. F.prototype means storing the methods in prototype property of the function.

function CreateUser(name, age) {
  this.name = name;
  this.age = age;
}

CreateUser.prototype.sayHello = function () {
  return `Welcome ${this.name}`;
};

// Use new to create two new objects with the data of two different person and re-assign the value of personOne and personTwo.
let personOne = new CreateUser("Alice", 25);
let personTwo = new CreateUser("Bob", 30);

// Try calling personOne.sayHello() and personTwo.sayHello(). Check if you get the required output.
console.log(personOne.sayHello());

// Convert the createUser function into User class.
class User {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  sayHello() {
    return `Welcome ${this.name}`;
  }
}

let obj = new User("Saurabh Rajput", 24);
console.log(obj.sayHello());

// Check by creating two instance of the class using data of two different persons and re-assign the value of personOne and personTwo
personOne = new User("Sanju", 25);
personTwo = new User("BABA", 30);

// Try calling personOne.sayHello() and personTwo.sayHello(). Check if you get the required output.
console.log(personOne.sayHello());
console.log(personTwo.sayHello());
