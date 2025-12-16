const fs = require("fs");
const db = require("./../db.json");
const { dbConnection } = require("./../configs/db");
const { ObjectId, MongoDBCollectionNamespace } = require("mongodb");
const { title } = require("process");
const { brotliDecompress } = require("zlib");

const find = async () => {
  const db = await dbConnection();
  const usersCollection = db.collection("users");
  const users = await usersCollection.find({}).toArray();
  return users;
};

const add = async (newUser) => {
  const db = await dbConnection();
  const usersCollection = db.collection("users");
  const result = await usersCollection.insertOne(newUser);
};
const upgrate = async (userID) => {
  const db = await dbConnection();
  const usersCollection = db.collection("users");
  const result = await usersCollection.updateOne(
    { _id: new ObjectId(userID) },
    { $set: { role: "ADMIN" } }
  );
};
const crimeUser = async (userID, newCrime) => {
  const db = await dbConnection();
  const usersCollection = db.collection("users");
  const result = await usersCollection.updateOne(
    { _id: new ObjectId(userID) },
    { $set: { crime: newCrime } }
  );
};
const findUser = async (username, email) => {
  const db = await dbConnection();
  const usersCollection = db.collection("user");
  const result = await usersCollection.findOne({ username: username, email: email });
};
module.exports = {
  find,
  add,
  upgrate,
  crimeUser,
  findUser,
};
