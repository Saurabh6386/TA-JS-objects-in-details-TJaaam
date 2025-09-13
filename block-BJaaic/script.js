// function Person(fname, lname) {
//   this.firstname = fname;
//   this.lastname = lname;
// }

// Person.prototype.fullname = function () {
//   return this.firstname + " " + this.lastname;
// };

// const p1 = new Person("Arya", "Stark");
// // console.log(p1.fullname());
// console.log(p1);

// function superhero(fname, lname) {
//   Person.call(this, fname, lname);
//   this.issuperhero = true;
// }

// superhero.prototype.fightcrime = function () {
//   console.log("Fighting criminal");
// };

// superhero.prototype = Object.create(Person.prototype);

// const batman = new superhero("Bruce", "Wayne");
// // console.log(batman.fullname());

// console.log(batman);


function Animal(loc, legs){
    this.location = loc;
    this.nooflegs = legs;
}

Animal.prototype.eat = function (){
    console.log(`I live in ${this.location} and i can eat`);
}

Animal.prototype.changelocation = function (newlocation){
    this.location = newlocation;
}

Animal.prototype.summary = function (){
    console.log(`I live in ${this.location} and I have ${this.nooflegs}`);
}

// const dog = new Animal("Goa", 4);
// console.log(dog);
// console.log(dog.eat());
// console.log(dog.summary());

// dog.changelocation("Delhi");

// console.log(dog.eat());
// console.log(dog.summary());

function Dog(name, color, loc, legs){
    Animal.call(this, loc, legs);
    this.name = name
    this.color = color
}

Dog.prototype = Object.create(Animal.prototype);

const d1 = new Dog("Tommy", "black", "Noida", 4);
console.log(d1);



function cat(name, colorofeyes, loc, legs){
    Animal.call(this, loc, legs)
    this.name = name
    this.eyes = colorofeyes
}
cat.prototype = Object.create(Animal.prototype);

const cat1 = new cat('tillu', "blue", "delhi", 4);
console.log(cat1);
