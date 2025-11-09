
class App{
    constructor(){
        this.addButton = document.querySelector("#addBookButton");
        this.title = document.querySelector("#book_title");
        this.author = document.querySelector("#book_author");
        this.numPages = document.querySelector("#book_pages");
        this.libList = document.querySelector(".libList");
        this.bookList = [];

        this.addButton.addEventListener("click", (event) => {
            this.addBook(event); 
        });
    }

    addBook(){
        event.preventDefault();
        let newBook = new Book(this.title.value, this.author.value, this.numPages.value);
        this.title.value = "";
        this.author.value = "";
        this.numPages.value = "";
        this.bookList.push(newBook);
        this.addBookToList(newBook);
    }

    addBookToList(newBook){
        let libItem = document.createElement("div");
        libItem.setAttribute("class", "libItem");

        libItem.textContent = `
            Title:           ${newBook.title},
            Author:          ${newBook.author},
            Number of Pages: ${newBook.pages},
            Read:            ${newBook.read}`;

        this.libList.appendChild(libItem);
    }
}

class Book{
    constructor(title, author, pages, read=true){
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.read = read;
        this.id = crypto.randomUUID();
    }
}

let page = new App();
