import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Projects() {

  const [projects, setProjects] = useState([]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");

  const [editId, setEditId] = useState(null);

  const [search, setSearch] = useState("");

  // LOAD PROJECTS
  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = () => {

    API.get("/projects")
      .then((res) => {

        setProjects(
          Array.isArray(res.data)
            ? res.data
            : []
        );
      })
      .catch((err) => {

        console.log(err);

        setProjects([]);
      });
  };

  // ADD PROJECT
  const addProject = () => {

    if (!name || !description || !budget) {
      alert("Fill all fields");
      return;
    }

    API.post("/projects", {
      name,
      description,
      budget: Number(budget)
    })
    .then(() => {

      clearForm();

      loadProjects();
    })
    .catch((err) => console.log(err));
  };

  // UPDATE PROJECT
  const updateProject = () => {

    API.put(`/projects/${editId}`, {
      name,
      description,
      budget: Number(budget)
    })
    .then(() => {

      clearForm();

      setEditId(null);

      loadProjects();
    })
    .catch((err) => console.log(err));
  };

  // DELETE PROJECT
  const deleteProject = (id) => {

    API.delete(`/projects/${id}`)
      .then(() => loadProjects())
      .catch((err) => console.log(err));
  };

  // EDIT PROJECT
  const handleEdit = (p) => {

    setEditId(p.id);

    setName(p.name || "");

    setDescription(p.description || "");

    setBudget(p.budget || "");
  };

  // CLEAR FORM
  const clearForm = () => {

    setName("");

    setDescription("");

    setBudget("");
  };

  return (

    <>
      <Navbar />

      <div
        style={{
          padding: "30px",
          background: "#f4f6f9",
          minHeight: "100vh"
        }}
      >

        <h2 style={{ marginBottom: "20px" }}>
          Projects
        </h2>

        {/* FORM */}
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            marginBottom: "20px"
          }}
        >

          <input
            placeholder="Project Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={inputStyle}
          />

          <input
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={inputStyle}
          />

          <input
            type="number"
            placeholder="Budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            style={inputStyle}
          />

          <button
            onClick={
              editId
                ? updateProject
                : addProject
            }
            style={primaryButton}
          >
            {editId
              ? "Update Project"
              : "Add Project"}
          </button>
        </div>

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search project..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            marginBottom: "15px",
            width: "250px",
            borderRadius: "5px",
            border: "1px solid #ccc"
          }}
        />

        {/* TABLE */}
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
          }}
        >

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse"
            }}
          >

            <thead>

              <tr
                style={{
                  background: "#0d6efd",
                  color: "white"
                }}
              >

                <th style={thStyle}>ID</th>

                <th style={thStyle}>Name</th>

                <th style={thStyle}>Description</th>

                <th style={thStyle}>Budget</th>

                <th style={thStyle}>Actions</th>

              </tr>

            </thead>

            <tbody>

              {(projects || [])

                .filter((p) =>
                  p.name
                    ?.toLowerCase()
                    .includes(
                      search.toLowerCase()
                    )
                )

                .map((p) => (

                  <tr
                    key={p.id}
                    style={{ textAlign: "center" }}
                  >

                    <td style={tdStyle}>
                      {p.id}
                    </td>

                    <td style={tdStyle}>
                      {p.name}
                    </td>

                    <td style={tdStyle}>
                      {p.description}
                    </td>

                    <td style={tdStyle}>
                      ₹ {p.budget}
                    </td>

                    <td style={tdStyle}>

                      <button
                        onClick={() => handleEdit(p)}
                        style={editBtn}
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteProject(p.id)}
                        style={deleteBtn}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))}

            </tbody>

          </table>

        </div>

      </div>
    </>
  );
}

/* STYLES */

const inputStyle = {

  padding: "10px",

  marginRight: "10px",

  borderRadius: "5px",

  border: "1px solid #ccc"
};

const primaryButton = {

  padding: "10px 15px",

  background: "#0d6efd",

  color: "white",

  border: "none",

  borderRadius: "5px",

  cursor: "pointer"
};

const editBtn = {

  padding: "6px 10px",

  marginRight: "8px",

  background: "#ffc107",

  border: "none",

  borderRadius: "5px",

  cursor: "pointer"
};

const deleteBtn = {

  padding: "6px 10px",

  background: "#dc3545",

  color: "white",

  border: "none",

  borderRadius: "5px",

  cursor: "pointer"
};

const thStyle = {

  padding: "10px"
};

const tdStyle = {

  padding: "10px",

  borderBottom: "1px solid #eee"
};

export default Projects;