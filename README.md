# Mini Library

A simple web application to keep track of books in your personal library. Users can add books with a title, author, number of pages, and track whether the book has been read.

## Features

- Add books to the library.
- Display book details (title, author, number of pages, read status).
- Unique IDs are assigned to each book.

## Technologies Used

- HTML
- CSS
- JavaScript

## Usage

1. Open `index.html` in a web browser.
2. Fill in the "Book Title," "Book Author," and "Number of Pages" fields.
3. Click **Add Book**.
4. The book will appear in the library list below the form.

## Code Structure

- `index.html` – Contains the form and library display container.
- `style.css` – Optional styling for the app.
- `script.js` – Handles adding books, storing them in an array, and displaying them.

## How It Works

1. User fills out the form and clicks **Add Book**.
2. A `Book` object is created using the input values and assigned a unique ID.
3. The book is added to the `bookList` array.
4. The book details are displayed dynamically in the library section.

