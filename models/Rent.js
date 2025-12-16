const fs = require("fs");
const db = require("./../db.json");
const { dbConnection } = require("./../configs/db");
const { ObjectId, MongoDBCollectionNamespace } = require("mongodb");
const { title } = require("process");
const { brotliDecompress } = require("zlib");

const rentBook = async (newRent) => {
  const db = await dbConnection();
  const rentsCollection = db.collection("rents");
  const result = rentsCollection.insertOne(newRent);
};

module.exports = {
  rentBook,
};
