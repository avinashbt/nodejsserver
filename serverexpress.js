const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// Define the structure of user documents
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true }
});

const User = mongoose.model("User", userSchema);

// Save a user
app.post("/users", async (req, res) => {
  try {
    const user = await User.create({
      name: req.body.name,
      role: req.body.role
    });

    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ message: "Unable to create user" });
  }
});

// Get saved users
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Unable to fetch users" });
  }
});

// Connect to MongoDB before starting the server
async function startServer() {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/myapp"
    );

    const PORT = process.env.PORT || 3000;

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Startup failed:", error.message);
    process.exit(1);
  }
}

startServer();