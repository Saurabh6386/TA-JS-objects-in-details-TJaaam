// Prototypal pattern of object creation (Put methods inside an object and create object using Object.create)

const quiz = {
  isAnswerCorrect: function (indx) {
    return this.correctAnswerIndex === indx;
  },
  getCorrectAnswer: function () {
    return this.options[this.correctAnswerIndex];
  },
};

const obj = Object.create(quiz);
obj.title = "Where is the capital of Jordan";
obj.options = ["Tashkent", "Amaan", "Kuwait City", "Nairobi"];
obj.correctAnswerIndex = 1;

console.log(obj.isAnswerCorrect(1));
console.log(obj.isAnswerCorrect(2));
console.log(obj.getCorrectAnswer());

// Pseudoclassical Pattern (Put methods inside F.prototype and use new to call function)

function Quiz(title, options, correctAnswerIndex) {
  this.title = title;
  this.options = options;
  this.correctAnswerIndex = correctAnswerIndex;
}

Quiz.prototype.isAnswerCorrect = function (ind) {
  return this.correctAnswerIndex === ind;
};

Quiz.prototype.getCorrectAnswer = function(){
    return this.options[this.correctAnswerIndex];
}

const q1 = new Quiz(
  "Where is the capital of Jordan",
  ["Tashkent", "Amaan", "Kuwait City", "Nairobi"],
  1
);

console.log(q1.isAnswerCorrect(1));
console.log(q1.getCorrectAnswer());

// Create using class

class Quiz1 {
  constructor(title, options, CorrectAnswerInd) {
    this.title = title;
    this.options = options;
    this.CorrectAnswerInd = CorrectAnswerInd;
  }
  isAnswerCorrect(indx) {
    return this.CorrectAnswerInd === indx;
  }
  getCorrectAnswer() {
    return this.options[this.CorrectAnswerInd];
  }
}

const q2 = new Quiz1(
  "Where is the capital of Jordan",
  ["Tashkent", "Amaan", "Kuwait City", "Nairobi"],
  1
);

console.log(q2);
console.log(q2.isAnswerCorrect(1));
console.log(q2.getCorrectAnswer());

