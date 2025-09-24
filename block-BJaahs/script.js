// **********Without Object

// let title = 'Where is the capital of Jordan'
// let options = ['Tashkent', 'Amaan', 'Kuwait City', 'Nairobi']
// let correctAnswerIndex = 1

// function isAnswerCorrect(ind){
//     return correctAnswerIndex === ind;
// }
// function getCorrectAnswer(){
//     return options[correctAnswerIndex];
// }

// console.log(isAnswerCorrect(1));
// console.log(isAnswerCorrect(0));
// console.log(getCorrectAnswer());

// ************Organize using object

// const testData = {
//   title: 'Where is the capital of Jordan',
//   options: ['Tashkent', 'Amaan', 'Kuwait City', 'Nairobi'],
//   correctAnswerIndex: 1,
// }

// class Question{
//     constructor(title, option, correctans){
//         this.title = title;
//         this.option = option;
//         this.correctans = correctans;
//     }
//     iscorrectans(correctansind){
//         return this.correctans === correctansind;
//     }
//     getcorrectans(){
//         return this.correctans;
//     }
// }

// let obj = new Question(testData.title, testData.options, testData.correctAnswerIndex);

// console.log(obj);
// console.log(obj.iscorrectans(1));
// console.log(obj.getcorrectans());

//******************* */ Use a function to create object

// function question1(title, options, correctans) {
//   return {
//     title,
//     options,
//     correctans,
//     isAnswerCorrect: function(correctansind) {
//       return correctans === correctansind;
//     },
//     getCorrectAnswer: function() {
//       return options[correctans];
//     },
//   };
// }

// const ques = question1('Where is the capital of Jordan',  ['Tashkent', 'Amaan', 'Kuwait City', 'Nairobi'], 1);

// console.log(ques.isAnswerCorrect(1)); // true
// console.log(ques.getCorrectAnswer()); // 'Amaan'

// ********************************Convert the function to use this keyword

function Question(title, options, correctAnswerIndex) {
  this.title = title;
  this.options = options;
  this.correctAnswerIndex = correctAnswerIndex;
  (this.isAnswerCorrect = function (correctansind) {
    return this.correctAnswerIndex === correctansind;
  }),
    (this.getCorrectAnswer = function () {
      return this.options[correctAnswerIndex];
    });
}

const q1 = new Question(
  "Where is the capital of Jordan",
  ["Tashkent", "Amaan", "Kuwait City", "Nairobi"],
  1
);

const q2 = new Question(
  "Where is the capital of France",
  ["Paris", "London", "Berlin", "Madrid"],
  0
);

console.log(q1.isAnswerCorrect(1));
console.log(q1.getCorrectAnswer());

console.log(q2.isAnswerCorrect(2));
console.log(q2.getCorrectAnswer());