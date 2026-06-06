const express = require("express");

const app = express();

app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("Task Manager API Running");
});

// Register Route
app.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  res.json({
    message: "User Registered Successfully",
    user: {
      name,
      email
    }
  });
});

// Login Route
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  res.json({
    message: "Login Successful",
    email: email
  });
});
let tasks = [];

// Get all tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// Add task
app.post("/tasks", (req, res) => {
  const task = {
    id: Date.now(),
    title: req.body.title
  };

  tasks.push(task);

  res.json(task);
});

// Delete task
app.delete("/tasks/:id", (req, res) => {
  tasks = tasks.filter(
    task => task.id != req.params.id
  );

  res.json({
    message: "Task Deleted"
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
