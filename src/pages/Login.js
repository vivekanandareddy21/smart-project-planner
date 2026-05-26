import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {

    API.post("/auth/login", {
      email,
      password
    })

    .then(res => {

      // save JWT token
      localStorage.setItem("token", res.data.token);

      alert("Login Successful!");

      navigate("/dashboard");
    })

    .catch(err => {

      console.log(err);

      alert("Invalid credentials");
    });
  };

  return (
    <div style={container}>

      <div style={card}>

        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={input}
        />

        <button onClick={handleLogin} style={button}>
          Login
        </button>

        <p style={{ marginTop: "10px" }}>
          Don't have an account?{" "}

          <span
            style={link}
            onClick={() => navigate("/signup")}
          >
            Sign Up
          </span>
        </p>

        <p>

          <span
            style={link}
            onClick={() => navigate("/forgot-password")}
          >
            Forgot Password?
          </span>

        </p>

      </div>

    </div>
  );
}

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
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  width: "300px"
};

const input = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  borderRadius: "5px",
  border: "1px solid #ccc"
};

const button = {
  width: "100%",
  padding: "10px",
  background: "#0d6efd",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer"
};

const link = {
  color: "#0d6efd",
  cursor: "pointer"
};

export default Login;