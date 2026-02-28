// const http = require('http');
const mongoose = require('mongoose');
const express = require('express'); // Import the library
const cors = require('cors');
const app = express();              // Initialize the app
const PORT = 5000;                  // Choose a port

// const server = http.createServer((req, res) => {
//   res.statusCode = 200;
//   res.setHeader('Content-Type', 'text/plain');
//   res.end('Hello World\n');
// });

// server.listen(4000, '127.0.0.1', () => {
//   console.log('Server running at http://127.0.0.1:4000/');
// });

app.use(cors());
app.use(express.json());

//Text API Endpoint
app.get('/api/ping', (req, res) => {
  res.json({ message: "Ping from the Backend!" }); 
});

app.get('/api/add/:a/:b', async (req, res) => {
  const { a, b } = req.params;
  const sum = parseInt(a) + parseInt(b);
  res.json({ result: sum });
});



// 1. Connect to MongoDB (Use a local string or MongoDB Atlas)
mongoose.connect('mongodb://localhost:27017/taskdb');

// 2. Define the Data Shape (Schema)
const Task = mongoose.model('Task', { title: String, completed: Boolean });

// 3. The API Routes
// GET: Send all tasks to React
app.get('/tasks', async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// POST: Receive a new task from React
app.post('/tasks', async (req, res) => {
  const newTask = new Task(req.body);
  await newTask.save();
  res.json(newTask);
});

app.delete('/tasks/:id', async (req, res) => {
  await Task.deleteOne({ _id: req.params.id });
  res.json({ message: "Task deleted" });
});

app.put('/tasks/:id', async (req, res) => {
  const updatedTask = await Task.updateOne({ _id: req.params.id }, { $set: req.body });
  res.json(updatedTask);
});


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));




