import "../styles/Auth.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState("admin");

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Selected role:", role);

    if (role === "admin") navigate("/admin");
    else if (role === "manager") navigate("/manager");
    else if (role === "engineer") navigate("/engineer");
    else navigate("/client");
  };

  return (
    <div className="auth-container">
      <form className="auth-box" onSubmit={handleLogin}>
        <h2>Welcome Back</h2>

        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="admin">Admin</option>
          <option value="manager">Project Manager</option>
          <option value="engineer">Site Engineer</option>
          <option value="client">Client</option>
        </select>

        <button type="submit">Login</button>

        <p onClick={() => navigate("/register")}>
          New user? <span>Register</span>
        </p>
      </form>
    </div>
  );
}

export default Login;
