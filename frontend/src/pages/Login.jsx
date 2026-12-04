
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, BriefcaseBusiness } from "lucide-react";
import API from "../services/api";
import "./Login.css";
import { useNavigate } from "react-router-dom";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("Job Seeker");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

 
const handleLogin = async (e) => {
  e.preventDefault();
  setError("");

  try {
    const response = await API.post("accounts/login/", {
      username,
      password,
    });

    localStorage.setItem("access", response.data.access);
    localStorage.setItem("refresh", response.data.refresh);
    console.log("New Access Token Saved:", !!localStorage.getItem("access"));

    const profileResponse = await API.get("accounts/profile/", {
      headers: {
        Authorization: `Bearer ${response.data.access}`,
      },
    });

    const actualRole = profileResponse.data.role;

    localStorage.setItem("role", actualRole);

    console.log("Actual Role:", actualRole);

    alert("Login Successful!");

   if (actualRole === "JOB_SEEKER") {
  navigate("/seeker-dashboard");
} 
else if (actualRole === "RECRUITER") {
  navigate("/recruiter-dashboard");
} 
else if (actualRole === "ADMIN") {
  navigate("/admin-dashboard");
}

  } catch (err) {
    console.log("Login Error:", err.response?.data || err.message);
    setError("Login failed. Please try again.");
  }
};


  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <div className="login-icon">
            <BriefcaseBusiness size={30} />
          </div>
          <h2>Welcome Back!</h2>
          <p>Login to continue your career journey.</p>
        </div>

        <form className="login-form" onSubmit={handleLogin}>
          <label>Select Your Role</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option>Job Seeker</option>
            <option>Recruiter</option>
            <option>Administrator</option>
          </select>

          <label>Username</label>
          <div className="login-input">
            <Mail size={19} />
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <label>Password</label>
          <div className="login-input">
            <Lock size={19} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>

          <div className="login-options">
            <label className="remember-label">
              <input type="checkbox" />
              Remember me
            </label>
            <a href="#forgot-password">Forgot Password?</a>
          </div>

          {error && <p className="error-message">{error}</p>}

         <button
  type="submit"
  className="login-submit"
  onClick={() => console.log("LOGIN BUTTON CLICKED")}
>
  Login to Account
</button>
        </form>

        <div className="login-footer">
          Don't have an account? <Link to="/register">Sign Up</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
