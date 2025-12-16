const fs = require("fs");
const db = require("./../db.json");
const { dbConnection } = require("./../configs/db");
const { ObjectId } = require("mongodb");
const { title } = require("process");

const find = async () => {
  const db = await dbConnection();
  const booksCollection = db.collection("books");
  const books = booksCollection.find({}).toArray();

  return books;
};

const remove = async (bookID) => {
  const db = await dbConnection();
  const booksCollection = db.collection("books");
  const result = await booksCollection.deleteOne({ _id: new ObjectId(bookID) });

  if (result.deletedCount) {
    return { message: "Book Removed Successfully" };
  } else {
    return { message: "Book Not Found" };
  }
};
const add = async (newBook) => {
  const db = await dbConnection();
  const booksCollection = db.collection("books");
  const result = await booksCollection.insertOne(newBook);
};
const back = async (bookID) => {
  const db = await dbConnection();
  const booksCollaction = db.collection("books");
  const result = booksCollaction.updateOne(
    { _id: new ObjectId(bookID) },
    { $set: { free: 1 } }
  );
};
const update = async (bookID, data) => {
  const db = await dbConnection();
  const booksCollaction = db.collection("books");
  const result = booksCollaction.updateMany(
    { _id: new ObjectId(bookID) },
    {
      $set: {
        title: data.title,
        author: data.author,
        price: data.price,
      },
    }
  );
};
const freeBook = async (bookID) => {
  const db = await dbConnection();
  const booksCollaction = db.collection("books");
  const free = booksCollaction.findOne({ _id: new ObjectId(bookID), free: 1 });
  return free;
};
const rentBook = async (bookID) => {
  const db = await dbConnection();
  const booksCollaction = db.collection("books");
  const result = booksCollaction.updateOne(
    { _id: new ObjectId(bookID) },
    { $set: { free: 0 } }
  );
};
module.exports = {
  find,
  remove,
  add,
  back,
  update,
  freeBook,
  rentBook,
};
