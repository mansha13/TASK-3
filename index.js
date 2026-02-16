const express = require("express");

const app = express();
const port = 3001;

app.use(express.json());

let nextId = 3;
const books = [
  { id: 1, title: "The Pragmatic Programmer", author: "Andrew Hunt" },
  { id: 2, title: "Clean Code", author: "Robert C. Martin" }
];

app.get("/books", (req, res) => {
  res.json(books);
});

app.post("/books", (req, res) => {
  const { title, author } = req.body || {};

  if (!title || !author) {
    return res.status(400).json({ message: "Title and author are required." });
  }

  const newBook = { id: nextId++, title, author };
  books.push(newBook);

  return res.status(201).json(newBook);
});

app.put("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const { title, author } = req.body || {};

  if (!Number.isInteger(id)) {
    return res.status(400).json({ message: "Invalid book id." });
  }

  const book = books.find((item) => item.id === id);
  if (!book) {
    return res.status(404).json({ message: "Book not found." });
  }

  if (!title && !author) {
    return res.status(400).json({ message: "Provide title or author to update." });
  }

  if (title) book.title = title;
  if (author) book.author = author;

  return res.json(book);
});

app.delete("/books/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id)) {
    return res.status(400).json({ message: "Invalid book id." });
  }

  const index = books.findIndex((item) => item.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Book not found." });
  }

  const removed = books.splice(index, 1)[0];
  return res.json(removed);
});

app.use((req, res) => {
  res.status(404).json({ message: "Route not found." });
});

app.listen(port, () => {
  console.log(`Books API listening on http://localhost:${port}`);
});
