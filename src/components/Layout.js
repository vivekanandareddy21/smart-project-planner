import { Link, Outlet, useNavigate } from "react-router-dom";

function Layout() {

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div>

      {/* NAVBAR */}
      <div style={navbar}>
        <h3>Smart Project Planner</h3>

        <div>
          <Link to="/dashboard" style={link}>Dashboard</Link>
          <Link to="/projects" style={link}>Projects</Link>
          <Link to="/tasks" style={link}>Tasks</Link>

          <button onClick={logout} style={logoutBtn}>
            Logout
          </button>
        </div>
      </div>

      {/* PAGE CONTENT */}
      <div style={{ padding: "20px" }}>
        <Outlet />
      </div>

    </div>
  );
}

/* styles */
const navbar = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  background: "#0d6efd",
  color: "white",
  padding: "10px 20px"
};

const link = {
  color: "white",
  marginRight: "15px",
  textDecoration: "none"
};

const logoutBtn = {
  background: "red",
  color: "white",
  border: "none",
  padding: "5px 10px",
  cursor: "pointer"
};

export default Layout;