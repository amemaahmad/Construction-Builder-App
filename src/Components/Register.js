import "../styles/Auth.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Register() {
  const navigate = useNavigate();
  const [role, setRole] = useState("client");

  const handleRegister = (e) => {
    e.preventDefault();
    // Backend later
    console.log("Register role:", role);
    navigate("/login");
  };

  return (
    <div className="auth-container">
      <form className="auth-box" onSubmit={handleRegister}>
        <h2>Create Account</h2>

        <input type="text" placeholder="Full Name" required />
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />

        <select onChange={(e) => setRole(e.target.value)}>
          <option value="admin">Admin</option>
          <option value="manager">Project Manager</option>
          <option value="engineer">Site Engineer</option>
          <option value="client">Client</option>
        </select>

        <button type="submit">Register</button>

        <p onClick={() => navigate("/login")}>
          Already have an account? <span>Login</span>
        </p>
      </form>
    </div>
  );
}

export default Register;
