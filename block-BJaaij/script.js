class Booklist {
  constructor() {
    this.booksarr = [];
    this.index = 0;
  }
  add(...books){
    this.booksarr.push(...books)
  }
  getcurrentbook(){
    return this.booksarr[this.index];
  }
  getnextbook(){
    return this.booksarr[this.index+1]
  }
  getpreviousbook(){
    return this.booksarr[this.index-1]
  }
  changeCurrentBook(ind){
    this.index = ind
  }
}

class Book {
  constructor(title, category, aurthor) {
    this.title = title;
    this.category = category;
    this.aurthor = aurthor;
    this.isread = false;
    this.finisheddate = null;
  }
  markBookAsRead() {
    this.isread = true;
    this.finisheddate = Date();
  }
}

let book1 = new Book("400 Days"      , "Mystery, Thriller"               , "Chetan Bhagat");
let book2 = new Book("Wings of fire" ,  "A P J Abdul Kalam, Arun Tiwari" ,  "Autobiography");
let book3 = new Book("	Murder!"     , "Crime"                           , "Arnold Bennett");
let book4 = new Book("The Open Boat" , "Classic"                         , "Stephen Crane");
let book5 = new Book("The Hostage"   , "Adventure"                       , "C. S. Forester");
console.group("Book");
console.log(book1.title);
console.log(book1.aurthor);
console.log(book1.category);
console.log(book1.isread);
console.log(book1.finisheddate);
book1.markBookAsRead();
console.log(book1.isread);
console.log(book1.finisheddate);
console.groupEnd();


let listOfBook = new Booklist()
listOfBook.add(book1,book2,book3,book4,book5)

console.log(listOfBook);