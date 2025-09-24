// *********************More about class
// Create a class named Square which accepts one parameter side and will set two property width and height to the value of side.
// Add a method named description that will alert a message saying The square is ${width} x ${height}
// Create another method named calcArea that will return the area of the square.
// Create a getter method named area that will return area of the square.
// Create a setter method named area that will accept a value (the value will be the area of any square like 144). Based on the input value update the width and height of the square.(The width and the height will be updated to 12 (12 * 12 = 144))
// Create a static method named isEqual which accepts two square instance (when you create a new object using the class). If the area of both square is same the method should return true or false. (Static methods are called directly on the class not in the instance)

class Square {
  constructor(side) {
    this.width = side;
    this.height = side;
  }
  description() {
    alert(`The square is ${this.width} x ${this.height}`);
  }
  calcArea() {
    return this.width * this.height;
  }
  get area() {
    return this.calcArea();
  }
  set area(a) {
    let s = Math.sqrt(a);
    this.height = s;
    this.width = s;
  }
  static isEqual(sq1, sq2) {
    return sq1.area === sq2.area;
  }
}

// Create two instance of the Square class (ex: let s1 = new Square(6);)
let s1 = new Square(10);
let s2 = new Square(13);

// Check the area getter method on both square.
console.log(s1.area);
console.log(s2.area);

// Check the isEqual method and pass the two instance you created above.
console.log(Square.isEqual(s1, s2));

//****************** */ User Class

// Create a class named User that accepts firstName and lastName property
// Create a getter method named fullName that will return the full name of the person.
// Create a fullName setter method that will accept full name parameter of the person. It will update the firstName and lastName based on the input. (Say if the user passed Arya Stark it will update the firstName to Arya and lastName to Stark. It will also check one condition if the length of the name passed is less than 5 characters it will alert a message saying Full name should be more than 5 characters)
// Create a method named nameContains which will accept string and will return true or false based on if the name of the user contains the text that passed by user.

class User {
  constructor(firstname, lastname) {
    this.fname = firstname;
    this.lname = lastname;
  }
  get fullname() {
    return `${this.fname} ${this.lname}`;
  }
  set fullname(name) {
    if (name.length < 5) {
      alert("Please Enter Full Name");
    }
    this.fname = name.split(" ")[0];
    this.lname = name.split(" ")[1];
  }
  nameContains(str) {
    return this.fullname.includes(str);
  }
}

// Create two instance of the User class
const u1 = new User("Saurabh", "Rajput");
const u2 = new User("Arya", "Stark");
console.log(u1.fullname);

// Check by using the fullName setter method with name bigger than 5 characters.
u1.fullname = "Arya Stark";
console.log(u1.fullname);

// Check by using the fullName setter method with name less than 5 characters.
// u1.fullname = "A S";

// Check the fullName using getter
console.log(u1.fullname);

// Check the nameContains method
console.log(u1.nameContains("Stark"));
