const url = require("url");
const userModel = require("./../models/User");
const { log } = require("console");

const getAll = async (req, res) => {
  const users = await userModel.find();
  res.writeHead(200, { "Content-Type": "application/json" });
  res.write(JSON.stringify(users));
  res.end();
};

const addUser = async (req, res) => {
  let user = "";

  req.on("data", (data) => {
    user = user + data.toString();
  });

  req.on("end", () => {
    const { name, username, email } = JSON.parse(user);
    const newUser = {
      name,
      username,
      email,
      crime: 0,
      role: "USER",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    const addUser = userModel.add(newUser);
    res.writeHead(201, { "Content-Type": "application/json" });
    res.write(JSON.stringify({ message: "New Book Added Successfully" }));
    res.end();
  });
};
const upgrateUser = async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const userID = parsedUrl.query.id;
  userModel.upgrate(userID);
  res.writeHead(200, { "Content-Type": "application/json" });
  res.write(JSON.stringify({ message: "User Upgraded Successfully" }));
  res.end();
};
const crimeUser = async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const userID = parsedUrl.query.id;
  let reqBody = "";

  req.on("data", (data) => {
    reqBody = reqBody + data.toString();
  });

  req.on("end", () => {
    const { crime } = JSON.parse(reqBody);
    userModel.crimeUser(userID, crime);
    res.writeHead(200, { "Content-Type": "application/json" });
    res.write(JSON.stringify({ message: "Crime Set Successfully" }));
    res.end();
  });
};
const loginUser = async (req, res) => {
  let user = "";

  req.on("data", (data) => {
    user = user + data.toString();
  });

  req.on("end", () => {
    const { username, email } = JSON.parse(user);

    const mainUser = userModel.findUser(username, email);

    if (mainUser) {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.write(
        JSON.stringify({ username: username, email: email , message:"you are login"})
      );
      res.end();
    } else {
      res.writeHead(401, { "Content-Type": "application/json" });
      res.write(JSON.stringify({ message: "User Not Found" }));
      res.end();
    }
  });
};
module.exports = {
  getAll,
  addUser,
  upgrateUser,
  crimeUser,
  loginUser,
};
