// server.js (ESM version)
import express from "express";
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json());

// In-memory DB
let users = [{ id: 1, name: "Fardin" }];

// GET /users
app.get("/users", (req, res) => {
  res.json(users);
});

// POST /users
app.post("/users", (req, res) => {
  if (!req.body.name) {
    return res.status(400).json({ error: "Name is required" });
  }
  const newUser = { id: users.length + 1, name: req.body.name };
  users.push(newUser);
  res.status(201).json(newUser);
});

// Start server
const port = 3000;
app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});
