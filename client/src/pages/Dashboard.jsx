import { useEffect, useState, useContext } from "react";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();
  
    useEffect(() => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    navigate("/");
    return;
  }

  fetchTasks();
}, []);
  
  const fetchTasks = async () => {
    const { data } = await API.get("/tasks");
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    await API.post("/tasks", { title });
    setTitle("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="p-6">
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <button onClick={handleLogout} className="bg-red-500 text-white px-3">Logout</button>
      </div>

      <div className="mt-4">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="New Task" className="border p-2" />
        <button onClick={addTask} className="bg-blue-500 text-white px-3 ml-2">Add</button>
      </div>

      <ul className="mt-4 space-y-2">
        {tasks.map((task) => (
          <li key={task._id} className="flex justify-between border p-2">
            {task.title}
            <button onClick={() => deleteTask(task._id)} className="text-red-500">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;