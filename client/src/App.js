import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [data, setData] = useState("");
  const [sum, setSum] = useState(0);
  const [tasks, setTasks] = useState([]);
  const [tasksData, setTasksData] = useState({
    title: "",
    completed: false
  });

  useEffect(() => {
    fetch('http://localhost:5000/api/ping')
      .then(response => response.json())
      .then(json => setData(json.message))
      .catch(err => console.error("Error fetching data:", err));

    axios.get('http://localhost:5000/api/add/11/72')
      .then(response => setSum(response.data.result))
      .catch(err => console.error("Error fetching data:", err));

    // FETCHING Tasks (The "GET" request)
    axios.get('http://localhost:5000/tasks')
      .then(response => setTasks(response.data))
      .catch(err => console.error("Error fetching data:", err));
  }, []);

  const handleTaskDataChange = (e) => {
    const { name, value } = e.target; // Extract name and value from the event
    setTasksData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    const newTask = {
      title: tasksData.title,
      completed: false
    };
    axios.post('http://localhost:5000/tasks', newTask)
      .then(response => {
        setTasks(prev => [...prev, response.data]);
      })
      .catch(err => console.error("Error adding task:", err));
  }

  const handleDeleteTask = (id) => {
    axios.delete(`http://localhost:5000/tasks/${id}`)
      .then(response => {
        setTasks(prev => prev.filter(t => t._id !== id));
      })
      .catch(err => console.error("Error deleting task:", err));
  }

  const handleUpdateTask = (id, completed) => {
    axios.put(`http://localhost:5000/tasks/${id}`, { completed: !completed })
      .then(response => {
        setTasks(prev => prev.map(t => t._id === id ? { ...t, completed: !t.completed } : t));
      })
      .catch(err => console.error("Error updating task:", err));
  }

  return (
    <div>
      <h1>Backend says: {data || "Loading..."}</h1>
      <h1>Sum: {sum || "Loading..."}</h1>
      <hr />
      <form>
        <input type="text" name="title" placeholder="New Task" value={tasksData.title} onChange={handleTaskDataChange} />
        <button type="submit" onClick={handleAddTask} className="btn btn-primary">Add</button>
      </form>
      <h1>Tasks:</h1>
      <ul>
        {tasks.map(task => (
          <li key={task._id}>
            {task.title} - {task.completed? "Completed" : "Not Completed"} -  
            <button className="btn btn-success" onClick={() => axios.put(`http://localhost:5000/tasks/${task._id}`, { completed: !task.completed })
              .then(response => {
                setTasks(prev => prev.map(t => t._id === task._id ? { ...t, completed: !t.completed } : t));
              })
              .catch(err => console.error("Error updating task:", err))}
            > {task.completed? "Incomplete" : "Complete"} </button>
            <button className="btn btn-danger" onClick={() => axios.delete(`http://localhost:5000/tasks/${task._id}`)
              .then(response => {
                setTasks(prev => prev.filter(t => t._id !== task._id));
              })
              .catch(err => console.error("Error deleting task:", err))}
            > Delete </button>

            <button></button>

          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
