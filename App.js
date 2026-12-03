require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const registerRoute = require("./Register");
const loginRoute = require("./Login");
const getDetailsRoute = require("./GetDetails");

const app = express();
const PORT = process.env.PORT || 4001;

app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error.message);
  });

app.get("/", (req, res) => {
  return res.status(200).json({ message: "Home Page Retrieved" });
});

app.use("/register", registerRoute);
app.use("/login", loginRoute);
app.use("/details", getDetailsRoute);

app.listen(PORT, () => {
  console.log(`Server is running at ${PORT} port`);
});
