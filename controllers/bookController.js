const url = require("url");

const BookModel = require("./../models/Book");

const getAll = async (req, res) => {
  const books = await BookModel.find();

  res.writeHead(200, { "Content-Type": "application/json" });
  res.write(JSON.stringify(books));
  res.end();
};

const removeOne = async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const bookID = parsedUrl.query.id;

  const removedBook = await BookModel.remove(bookID);
  res.writeHead(200, { "Content-Type": "application/json" });
  res.write(JSON.stringify(removedBook));
  res.end();
};
const addBook = async (req, res) => {
  let book = "";

  req.on("data", (data) => {
    book = book + data.toString();
  });

  req.on("end", () => {
    const { title, author, price } = JSON.parse(book);
    const newBook = {
      title,
      author,
      price,
      free: 1,
      createdAt: new Date(),
      updatedAt : new Date(),
    };
    const addBook = BookModel.add(newBook);
    res.writeHead(201, { "Content-Type": "application/json" });
    res.write(JSON.stringify({ message: "New Book Added Successfully" }));
    res.end();
  });
};
const backBook = async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const bookID = parsedUrl.query.id;
  const result = BookModel.back(bookID);
  res.writeHead(200, { "Content-Type": "application/json" });
  res.write(JSON.stringify({ message: "Book Backed Successfully" }));
  res.end();
};
const updateBook = async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const bookID = parsedUrl.query.id;

  let bookNewInfos = "";

  req.on("data", (data) => {
    bookNewInfos = bookNewInfos + data.toString();
  });

  req.on("end", () => {
    const reqBody = JSON.parse(bookNewInfos);
    BookModel.update(bookID, reqBody);
    res.writeHead(200, { "Content-Type": "application/json" });
    res.write(JSON.stringify({ message: "Book Updated Successfully" }));
    res.end();
  });
};
module.exports = {
  getAll,
  removeOne,
  addBook,
  backBook,
  updateBook,
};
