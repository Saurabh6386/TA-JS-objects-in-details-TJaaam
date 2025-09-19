let rootelm = document.querySelector(".container");
let nxtbtn = document.querySelector(".nextbtn");
let scoredis = document.querySelector(".score");

class Question {
  constructor(title, options, correct) {
    this.title = title;
    this.options = options;
    this.correct = correct;
  }
  iscorrect(answer) {
    return answer === this.options[this.correct];
  }
}

class Quiz {
  constructor(allQuestions) {
    this.allQuestions = allQuestions.map(
      (q) => new Question(q.title, q.options, q.correctAns)
    );
    this.activeinx = 0;
    this.score = 0;
  }
  createUI() {
    let display = this.allQuestions[this.activeinx];
    let div = document.createElement("div");
    div.classList.add("ques");
    let p = document.createElement("p");
    p.classList.add("question");
    p.innerText = display.title;
    let optp = document.createElement("p");
    optp.classList.add("options");

    display.options.forEach((op) => {
      let span = document.createElement("span");
      span.innerText = op;
      optp.append(span);
    });

    optp.addEventListener("click", (event) => {
      let ans = event.target.innerText;
      let checkans = this.allQuestions[this.activeinx];

      console.log(checkans.iscorrect(ans));
      if (checkans.iscorrect(ans)) {
        this.score += 1;
        scoredis.innerText = this.score;
      }
      optp.style.pointerEvents = "none";
    });

    div.append(p, optp);
    rootelm.append(div);
  }
  add(title, options, correct) {
    let qu = new Question(title, options, correct);
    this.allQuestions.push(qu);
  }
  nextquestion() {
    if (this.activeinx < ques.length - 1) {
      rootelm.innerHTML = "";
      this.activeinx += 1;
      this.createUI();
    }
  }
}

nxtbtn.addEventListener("click", () => {
  obj.nextquestion();
});

let obj = new Quiz(ques);

obj.createUI();
