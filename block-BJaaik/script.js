class Person {
  constructor(name, age, gender) {
    this.name = name;
    this.age = age;
    this.gender = gender;
  }

  eat() {
    return `${this.name} of age ${this.age} of gender ${this.gender} is eating`;
  }
  sleep() {
    return `${this.name} of age ${this.age} of gender ${this.gender} is sleeping`;
  }

  walk() {
    return `${this.name} of age ${this.age} of gender ${this.gender} is walking`;
  }
}

let person = new Person("Saurabh", 18, "Male");
console.log(person);

class Player extends Person {
  constructor(name, age, gender, sportsname) {
    super(name, age, gender);
    this.sportsname = sportsname;
  }
  play() {
    return `${this.name} of age ${this.age} of gender ${this.gender} is playing ${this.sportsname}`;
  }
}

let player = new Player("Dhoni", 48, "Male", "Cricket");
console.log(player);

class Teacher extends Person {
  constructor(name, age, gender, institute) {
    super(name, age, gender);
    this.institutename = institute;
  }
  teach() {
    return `${this.name} of age ${this.age} of gender ${this.gender} is teaching in ${this.institutename}`;
  }
}

let teacher = new Teacher("Rose", 24, "Female", "BBD University");
console.log(teacher);

class Artist extends Person {
  constructor(name, age, gender, kind) {
    super(name, age, gender);
    this.kind = kind;
  }
  createart() {
    return `${this.name} of age ${this.age} of gender ${this.gender} is creating art of kind ${this.kind}`;
  }
}

let artist = new Artist("Manoj Bajpayee", 43, "Male", "Actor");
console.log(artist);

class Cricketer extends Player {
  constructor(name, age, gender, kind, teamname) {
    super(name, age, gender, kind);
    this.teamname = teamname;
  }
  playcricket() {
    return `${this.name} of age ${this.age} of gender ${this.gender} is playing cricket with team ${this.teamname}`;
  }
}

let cricketer = new Cricketer("Virat kohli", 34, "Male", "Cricketer", "India");
console.log(cricketer);
