import { useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem("token");

    navigate("/login");
  };

  return (
    <div style={{
      background: "#0d6efd",
      padding: "15px",
      display: "flex",
      alignItems: "center",
      color: "white"
    }}>

      <span
        style={linkStyle}
        onClick={() => navigate("/dashboard")}
      >
        Dashboard
      </span>

      <span
        style={linkStyle}
        onClick={() => navigate("/projects")}
      >
        Projects
      </span>

      <span
        style={linkStyle}
        onClick={() => navigate("/tasks")}
      >
        Tasks
      </span>

      <span
        style={linkStyle}
        onClick={() => navigate("/profile")}
      >
        Profile
      </span>

      <span
        style={{
          marginLeft: "auto",
          cursor: "pointer",
          fontWeight: "bold"
        }}
        onClick={logout}
      >
        Logout
      </span>

    </div>
  );
}

const linkStyle = {
  marginRight: "25px",
  cursor: "pointer",
  fontWeight: "500"
};

export default Navbar;