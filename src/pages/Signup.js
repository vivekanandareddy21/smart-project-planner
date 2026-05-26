import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Signup() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSignup = async () => {

    try {

      await API.post("/auth/register", {
        email,
        password
      });

      alert("Signup Successful");

      navigate("/login");

    } catch (err) {

      console.log(err);

      alert("Signup Failed");
    }
  };

  return (

    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f4f6f9"
      }}
    >

      <div
        style={{
          background: "white",
          padding: "30px",
          width: "350px",
          borderRadius: "10px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
        }}
      >

        <h2>Signup</h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
        />

        <button
          onClick={handleSignup}
          style={buttonStyle}
        >
          Signup
        </button>

        <p style={{ marginTop: "15px" }}>

          Already have account?{" "}

          <span
            onClick={() => navigate("/login")}
            style={{
              color: "#0d6efd",
              cursor: "pointer"
            }}
          >
            Login
          </span>

        </p>

      </div>

    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
  border: "1px solid #ccc",
  borderRadius: "5px"
};

const buttonStyle = {
  width: "100%",
  padding: "10px",
  background: "#198754",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer"
};

export default Signup;