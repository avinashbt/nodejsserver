const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Read JSON bodies sent by clients
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Hello Avinash! Express server is running." });
});

app.get("/users", (req, res) => {
  res.json([
    { id: 1, name: "Avinash", role: "Software Engineer" },
    { id: 2, name: "Rahul", role: "Developer" }
  ]);
});

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running at http://localhost:${PORT}`);
});