let rootelm = document.querySelector(".dataofbookdetail");
let addbookbtn = document.querySelector("button");

class MyBookList {
  constructor(root, list = []) {
    this.root = root;
    this.todo = list;
  }

  add(title, author, ISBN) {
    let book = new Book(title, author, ISBN);
    this.todo.push(book);
    this.createUIs();
  }
  createUIs() {
    rootelm.innerHTML = "";
    this.todo.forEach((elm) => {
      let div = document.createElement("div");

      let titlepara = document.createElement("p");
      let authorpara = document.createElement("p");
      let isbnpara = document.createElement("p");
      titlepara.innerText = elm.title;
      authorpara.innerText = elm.author;
      isbnpara.innerText = elm.ISBN;
      let x = document.createElement("p");
      x.innerText = "❌";

      x.addEventListener("click", (event) => {
        this.deletebook(elm.id);
      });

      div.append(titlepara, authorpara, isbnpara, x);

      rootelm.append(div);
    });
  }
  deletebook(id) {
    this.todo = this.todo.filter((book) => book.id !== id);
    this.createUIs();
  }
}

class Book {
  constructor(title, author, ISBN) {
    (this.title = title),
      (this.author = author),
      (this.ISBN = ISBN),
      (this.id = `id-${Date.now()}`);
  }
}

let books = new MyBookList(document.querySelector(".dataofbookdetail"));

function handleaddbookbtn(event) {
  event.preventDefault();
  let bookname = event.target.form.title.value;
  let authorname = event.target.form.author.value;
  let isbnnum = event.target.form.isbn.value;

  books.add(bookname, authorname, isbnnum);

  event.target.form.title.value = "";
  event.target.form.author.value = "";
  event.target.form.isbn.value = "";
}

addbookbtn.addEventListener("click", handleaddbookbtn);


