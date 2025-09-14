function makePerson(name, age) {
  let obj = {};
  obj.name = name;
  obj.age = age;

  return obj;
}

let ans = makePerson("Saurabh", 21);
console.log(ans);

// let personStore = Object.create({});

// console.log(personStore);

function personFromPersonStore(name, age) {
  let personStore = Object.create({});
  personStore.name = name;
  personStore.age = age;

  personStore.introduce = function () {
    return `Hi, my name is ${name}`;
  };

  return personStore;
}

let p1 = personFromPersonStore("Saurabh", 21);
console.log(p1.introduce());

function PersonConstructor() {
  this.greet = function () {
    console.log("Hello");
  };
}

let obj = new PersonConstructor();
obj.greet();

function PersonFromConstructor(name, age) {
  let person = new makePerson(name, age);
  person.introduce = function () {
    return `Hi, my name is ${name}`;
  };
  return person;
}

let check = PersonFromConstructor("Lovekush", 23);

console.log(check);

class PersonClass {
  constructor(name) {
    this.name = name;
  }
  greet() {
    console.log("Hello");
  }
}

class DeveloperClass extends PersonClass {
  constructor(name) {
    super(name);
  }
  introduce() {
    console.log(`Hello World, my name is ${this.name}`);
  }
}

let obj1 = new DeveloperClass("Himanshu");
obj1.introduce();

var userfunctionstore = {
  saytype: function () {
    return `Hi I Am a ${this.type}`;
  },
};

function userfactory(name, score){
    let user = Object.create(userfunctionstore);
    user.type = "User"
    user.name = name
    user.score = score

    return user
}

let u1 = userfactory("Saurabh", 100);
console.log(u1);

var adminfunctionstore = Object.create(userfunctionstore);
adminfunctionstore.sharePublicMessage = function(){
    return ("Welcome users!");
}

function adminfactory(name, score){
    let admin = Object.create(adminfunctionstore)
    admin.type = "Admin"
    admin.name = name
    admin.score = score
    return admin
}

let admin1 = adminfactory("Rahul", 200);
console.log(admin1.sharePublicMessage());