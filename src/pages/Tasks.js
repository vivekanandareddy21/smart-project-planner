import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Tasks() {

  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");
  const [projectId, setProjectId] = useState("");
  const [goal, setGoal] = useState("");
  const [timeline, setTimeline] = useState("");
  const [teamMembers, setTeamMembers] = useState("");

  const [editingId, setEditingId] = useState(null);

  const fetchTasks = () => {
    API.get("/tasks")
      .then(res => setTasks(res.data || []))
      .catch(() => setTasks([]));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ✅ ADD TASK
 const addTask = async () => {

    try {

        await API.post(`/tasks/project/${projectId}/tasks`, {

            title,

            status: "PENDING",

            goal,

            timeline,

            teamMembers

        });

        fetchTasks();

        setTitle("");

        setProjectId("");

        setGoal("");

        setTimeline("");

        setTeamMembers("");

    } catch (err) {

        console.log(err);
    }
};

  // ✅ DELETE TASK
  const deleteTask = (id) => {
    API.delete(`/tasks/${id}`)
      .then(() => fetchTasks())
      .catch(() => alert("Error deleting task"));
  };

  // ✅ EDIT TASK (LOAD DATA INTO FORM)
  const editTask = (task) => {
    setEditingId(task.id);
    setTitle(task.title);
    setGoal(task.goal);
    setTimeline(task.timeline);
    setTeamMembers(task.teamMembers);
  };

  // ✅ UPDATE TASK
  const updateTask = async () => {

    try {

        await API.put("/tasks", {

            id: editingId,

            title,

            status: "PENDING",

            goal,

            timeline,

            teamMembers

        });

        fetchTasks();

        setEditingId(null);

        setTitle("");

        setProjectId("");

        setGoal("");

        setTimeline("");

        setTeamMembers("");

    } catch (err) {

        console.log(err);
    }
};

  // ✅ RESET FORM
  const resetForm = () => {
    setTitle("");
    setProjectId("");
    setGoal("");
    setTimeline("");
    setTeamMembers("");
    setEditingId(null);
  };

  return (
    <div style={{ padding: "20px", background: "#f4f6f9", minHeight: "100vh" }}>
      <Navbar />

      <h2>Tasks</h2>

      {/* FORM */}
      <div style={{ marginBottom: "20px" }}>

        <input placeholder="Task Title" value={title} onChange={e => setTitle(e.target.value)} style={input}/>
        <input placeholder="Project ID" value={projectId} onChange={e => setProjectId(e.target.value)} style={input}/>
        <input placeholder="Goal" value={goal} onChange={e => setGoal(e.target.value)} style={input}/>
        <input placeholder="Timeline" value={timeline} onChange={e => setTimeline(e.target.value)} style={input}/>
        <input placeholder="Team Members" value={teamMembers} onChange={e => setTeamMembers(e.target.value)} style={input}/>

        {editingId ? (
          <>
            <button onClick={updateTask} style={updateBtn}>Update</button>
            <button onClick={resetForm} style={cancelBtn}>Cancel</button>
          </>
        ) : (
          <button onClick={addTask} style={button}>Add Task</button>
        )}
      </div>

      {/* TABLE */}
      {tasks.length === 0 ? (
        <p>No tasks found</p>
      ) : (
        <table border="1" cellPadding="10" style={{ width: "100%", background: "white" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Status</th>
              <th>Goal</th>
              <th>Timeline</th>
              <th>Team</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {tasks.map(task => (
              <tr key={task.id}>
                <td>{task.id}</td>
                <td>{task.title}</td>
                <td>{task.status}</td>
                <td>{task.goal}</td>
                <td>{task.timeline}</td>
                <td>{task.teamMembers}</td>

                <td>
                  <button onClick={() => editTask(task)} style={editBtn}>Edit</button>
                  <button onClick={() => deleteTask(task.id)} style={deleteBtn}>Delete</button>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

/* styles */
const input = {
  marginRight: "10px",
  marginBottom: "10px",
  padding: "8px"
};

const button = {
  padding: "8px 15px",
  background: "#0d6efd",
  color: "white",
  border: "none"
};

const updateBtn = {
  padding: "8px 15px",
  background: "green",
  color: "white",
  marginRight: "10px"
};

const cancelBtn = {
  padding: "8px 15px",
  background: "gray",
  color: "white"
};

const editBtn = {
  background: "orange",
  color: "white",
  marginRight: "5px",
  border: "none",
  padding: "5px"
};

const deleteBtn = {
  background: "red",
  color: "white",
  border: "none",
  padding: "5px"
};

export default Tasks;