// Using function to create object

// function User(name, id, noOfProjects) {
//   return {
//     name,
//     id,
//     noOfProjects,
//     getProjects() {
//       return this.noOfProjects;
//     },
//     changeName(newName) {
//       let oldname = this.name;
//       this.name = newName;
//       return oldname;
//     },
//     incrementProject(value = 1) {
//       this.noOfProjects += value;
//       return this.noOfProjects;
//     },
//     decrementProject(value = 1) {
//       this.noOfProjects -= value;
//       return this.noOfProjects;
//     },
//   };
// }

//  Using Object.create (prototypal pattern)

// let methods = {
//   getProjects() {
//     return this.noOfProjects;
//   },
//   changeName(newName) {
//     let oldname = this.name;
//     this.name = newName;
//     return oldname;
//   },
//   incrementProject(value = 1) {
//     this.noOfProjects += value;
//     return this.noOfProjects;
//   },
//   decrementProject(value = 1) {
//     this.noOfProjects -= value;
//     return this.noOfProjects;
//   },
// };

// function user(name, id, noOfProjects){
//     let obj = Object.create(methods);
//     obj.name = name
//     obj.id = id
//     obj.noOfProjects = noOfProjects
//     return obj
// }

//  Using Pseudoclassical Way

function User(name, id, noOfProjects) {
  this.name = name;
  this.id = id;
  this.noOfProjects = noOfProjects;
}

User.prototype = {
  getProjects() {
    return this.noOfProjects;
  },
  changeName(newName) {
    let oldname = this.name;
    this.name = newName;
    return oldname;
  },
  incrementProject(value = 1) {
    this.noOfProjects += value;
    return this.noOfProjects;
  },
  decrementProject(value = 1) {
    this.noOfProjects -= value;
    return this.noOfProjects;
  },
};

// Using Class

// class User {
//   constructor(name, id, noOfProjects = 0) {
//     this.name = name;
//     this.id = id;
//     this.noOfProjects = noOfProjects;
//   }
//   getProjects() {
//     return this.noOfProjects;
//   }
//   changeName(newName) {
//     let oldname = this.name;
//     this.name = newName;
//     return oldname;
//   }
//   incrementProject() {
//     this.noOfProjects += 1;
//     return this.noOfProjects;
//   }
//   decrementProject() {
//     this.noOfProjects -= 1;
//     return this.noOfProjects
//   }
// }

let firstProject = new User("Arya", 1, 5);
console.log(firstProject);
console.group(firstProject.name);
console.log(firstProject.id);
console.log(firstProject.noOfProjects);
console.log(firstProject.changeName("love"));
console.log(firstProject.incrementProject(122));
console.log(firstProject.changeName("kush"));
console.log(firstProject.decrementProject(4));
console.groupEnd();
