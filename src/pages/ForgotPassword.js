import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleReset = () => {
    API.post("/auth/forgot-password", {
      email,
      newPassword: password
    })
    .then(() => {
      alert("Password reset successful!");
      navigate("/login");
    })
    .catch(() => {
      alert("Error resetting password");
    });
  };

  return (
    <div style={container}>
      <div style={card}>
        <h2>Forgot Password</h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={input}
        />

        <input
          type="password"
          placeholder="New Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={input}
        />

        <button onClick={handleReset} style={button}>
          Reset Password
        </button>

        <p style={{ marginTop: "10px" }}>
          Back to{" "}
          <span onClick={() => navigate("/login")} style={link}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

/* styles */
const container = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh",
  background: "#f4f6f9"
};

const card = {
  background: "white",
  padding: "30px",
  borderRadius: "10px",
  width: "300px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
};

const input = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px"
};

const button = {
  width: "100%",
  padding: "10px",
  background: "#0d6efd",
  color: "white",
  border: "none",
  cursor: "pointer"
};

const link = {
  color: "#0d6efd",
  cursor: "pointer"
};

export default ForgotPassword;