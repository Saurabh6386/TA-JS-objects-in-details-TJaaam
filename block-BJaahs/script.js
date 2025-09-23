const testData = {
  title: 'Where is the capital of Jordan',
  options: ['Tashkent', 'Amaan', 'Kuwait City', 'Nairobi'],
  correctAnswerIndex: 1,
}

class Question{
    constructor(title, option, correctans){
        this.title = title;
        this.option = option;
        this.correctans = correctans;
    }
    iscorrectans(correctansind){
        return this.correctans === correctansind;
    }
    getcorrectans(){
        return this.correctans;
    }
}

let obj = new Question(testData.title, testData.options, testData.correctAnswerIndex);

console.log(obj);
console.log(obj.iscorrectans(1));
console.log(obj.getcorrectans());


