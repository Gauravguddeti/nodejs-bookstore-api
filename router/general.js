const express = require('express');
let books = require("../booksdb.js").books;
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;

const public_users = express.Router();

// Check if a user with the given username already exists
const doesExist = (username) => {
  return users.some(user => user.username === username);
}

// Register a new user
public_users.post("/register", (req, res) => {
  const { username, password } = req.body;

  if (username && password) {
    if (!doesExist(username)) {
      users.push({ "username": username, "password": password });
      return res.status(200).json({ message: "User successfully registered. Now you can login" });
    } else {
      return res.status(404).json({ message: "User already exists!" });
    }
  }
  return res.status(404).json({ message: "Unable to register user." });
});

// Get the book list available in the shop
public_users.get('/', function (req, res) {
  res.send(JSON.stringify(books, null, 4));
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  
  // Find book by ISBN
  for (let key in books) {
    if (books[key].isbn === isbn) {
      return res.send(books[key]);
    }
  }
  
  return res.status(404).json({ message: "Book not found" });
});

// Get book details based on author
public_users.get('/author/:author', function (req, res) {
  const author = req.params.author;
  const matchingBooks = [];
  
  // Find all books by the specified author
  for (let key in books) {
    if (books[key].author.toLowerCase() === author.toLowerCase()) {
      matchingBooks.push(books[key]);
    }
  }
  
  if (matchingBooks.length > 0) {
    return res.send(matchingBooks);
  } else {
    return res.status(404).json({ message: "No books found by this author" });
  }
});

// Get all books based on title
public_users.get('/title/:title', function (req, res) {
  const title = req.params.title;
  const matchingBooks = [];
  
  // Find all books with the specified title
  for (let key in books) {
    if (books[key].title.toLowerCase().includes(title.toLowerCase())) {
      matchingBooks.push(books[key]);
    }
  }
  
  if (matchingBooks.length > 0) {
    return res.send(matchingBooks);
  } else {
    return res.status(404).json({ message: "No books found with this title" });
  }
});

// Get book review
public_users.get('/review/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  
  // Find book by ISBN
  for (let key in books) {
    if (books[key].isbn === isbn) {
      return res.send(books[key].reviews);
    }
  }
  
  return res.status(404).json({ message: "Book not found" });
});

module.exports.general = public_users;
