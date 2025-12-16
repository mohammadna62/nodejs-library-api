const url = require("url");
const rentModel = require("./../models/Rent");
const bookModel = require("./../models/Book");
const { log } = require("console");

const rentBook = async (req, res) => {
  let reqBody = "";

  req.on("data", (data) => {
    reqBody = reqBody + data.toString();
  });

  req.on("end", () => {
    let { userID, bookID } = JSON.parse(reqBody);
    const isFreeBook = bookModel.freeBook(bookID);

    if (isFreeBook===1) {
      bookModel.rentBook(bookID);
      const newRent = {
        userID,
        bookID,
      };
      rentModel.rentBook(newRent);
      res.writeHead(201, { "Content-Type": "application/json" });
      res.write(JSON.stringify({ message: "Book Reserved Successfully" }));
      res.end();
    } else {
      res.writeHead(401, { "Content-Type": "application/json" });
      res.write(JSON.stringify({ message: "This book is not free" }));
      res.end();
    }
  });
};

module.exports = {
  rentBook,
};
