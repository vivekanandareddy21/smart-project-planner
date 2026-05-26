import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

function Dashboard() {

  const [projects, setProjects] = useState([]);

  useEffect(() => {

    API.get("/projects")

      .then(res => {

        console.log("Projects:", res.data);

        // pagination support
        if (res.data.content) {
          setProjects(res.data.content);
        }

        else {
          setProjects(res.data);
        }
      })

      .catch(err => {
        console.log(err);
      });

  }, []);

  // Chart Data
  const data = {
    labels: projects.map(project => project.name),

    datasets: [
      {
        label: "Project Budget",

        data: projects.map(project => project.budget),

        backgroundColor: "#0d6efd"
      }
    ]
  };

  return (

    <div style={{
      background: "#f4f6f9",
      minHeight: "100vh"
    }}>

      <Navbar />

      <div style={{ padding: "30px" }}>

        <h1 style={{
          marginBottom: "30px"
        }}>
          Dashboard
        </h1>

        {/* Summary Cards */}
        <div style={{
          display: "flex",
          gap: "20px",
          marginBottom: "40px"
        }}>

          <div style={cardStyle}>
            <h3>Total Projects</h3>
            <h2>{projects.length}</h2>
          </div>

          <div style={cardStyle}>
            <h3>Total Budget</h3>

            <h2>
              ₹
              {
                projects.reduce(
                  (total, p) => total + (p.budget || 0),
                  0
                )
              }
            </h2>
          </div>

        </div>

        {/* Chart */}
        <div style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
        }}>

          <h2 style={{ marginBottom: "20px" }}>
            Project Budget Visualization
          </h2>

          <Bar data={data} />

        </div>

      </div>

    </div>
  );
}

const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  width: "250px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
};

export default Dashboard;