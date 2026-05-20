// Import packages
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

// Import User model
const User = require("./models/User");

// Load .env file
dotenv.config({ path: "./config/.env" });

// Create express app
const app = express();

// Middleware (important for JSON body)
app.use(express.json());

/* =========================
   CONNECT TO DATABASE
========================= */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

/* =========================
   ROUTES
========================= */

/* GET ALL USERS */
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json(err);
  }
});

/* ADD NEW USER */
app.post("/users", async (req, res) => {
  try {
    const newUser = new User(req.body);
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(400).json(err);
  }
});

/* UPDATE USER BY ID */
app.put("/users/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedUser);
  } catch (err) {
    res.status(400).json(err);
  }
});

/* DELETE USER BY ID */
app.delete("/users/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted", deletedUser });
  } catch (err) {
    res.status(500).json(err);
  }
});

/* =========================
   START SERVER
========================= */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});