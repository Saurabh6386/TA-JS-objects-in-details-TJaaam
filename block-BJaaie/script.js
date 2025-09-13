class Animal {
  constructor(loc, legs) {
    this.location = loc;
    this.nooflegs = legs;
  }

  eat() {
    return `I live in ${this.location} and i can eat`;
  }

  changelocation(newlocation) {
    this.location = newlocation;
  }

  summary() {
    return `I live in ${this.location} and i can eat`;
  }
}

const a1 = new Animal("Delhi", 4);
console.log(a1);

a1.changelocation("Goa");
console.log(a1);

class Dog extends Animal {
  constructor(name, color) {
    super("Agra", 4);
    this.name = name;
    this.color = color;
  }
  bark() {
    return `I am ${this.name} and I can bark 🐶`;
  }

  changeName(newName) {
    this.name = newName;
  }
  changeColor(newColor) {
    this.color = newColor;
  }
  summary() {
    return `I am ${this.name} and I am of ${this.color} color. I can also bark`;
  }
}

let d1 = new Dog("Tommy", "Black");
console.log(d1);

class Cat extends Animal {
  constructor(name, colorofeyes) {
    super("Pune", 4);
    this.name = name;
    this.eyes = colorofeyes;
  }
  meow() {
    return `I am ${this.name} and I can do mewo meow 😹`;
  }
}

const cat1 = new Cat("Lucy", "Grey");
console.log(cat1);
