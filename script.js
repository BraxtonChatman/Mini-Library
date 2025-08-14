let addButton = document.querySelector("#addBookButton");
let title = document.querySelector("#book_title");
let author = document.querySelector("#book_author");
let numPages = document.querySelector("#book_pages");
let libList = document.querySelector(".libList");
let bookList = [];

function Book(title, author, pages, read=true){
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();
}


addButton.addEventListener("click", addBook);

function addBook(){
    event.preventDefault();
    let newBook = new Book(title.value, author.value, numPages.value);
    title.value = "";
    author.value = "";
    numPages.value = "";
    bookList.push(newBook);
    addBookToList(newBook);
}

function addBookToList(newBook){
    let libItem = document.createElement("div");
    libItem.setAttribute("class", "libItem");


    libItem.textContent = `
        Title:           ${newBook.title}
        Author:          ${newBook.author}
        Number of Pages: ${newBook.pages}
        Read:            ${newBook.read}`;

    libList.appendChild(libItem);
}

