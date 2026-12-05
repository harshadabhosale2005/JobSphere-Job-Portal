
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  BriefcaseBusiness
} from "lucide-react";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [role, setRole] = useState("Job Seeker");
  const [showPassword, setShowPassword] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    const nameParts = fullName.trim().split(/\s+/);

    const userData = {
      username: email.trim().split("@")[0],
      email: email.trim(),
      first_name: nameParts[0],
      last_name: nameParts.slice(1).join(" "),
      password: password,
      role: role === "Recruiter" ? "RECRUITER" : "JOB_SEEKER"
    };

    try {
      setLoading(true);

      const response = await API.post(
        "accounts/register/",
        userData
      );

      console.log("Registration successful:", response.data);

      alert("Registration successful! Please login.");
      navigate("/login");

    } catch (err) {
      console.log("Registration Error:", err.response?.data);
      console.log("Status Code:", err.response?.status);

      const errorMessage = err.response?.data
        ? JSON.stringify(err.response.data)
        : err.message;

      setError(errorMessage || "Registration failed");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">

        <div className="register-header">
          <div className="register-icon">
            <BriefcaseBusiness size={30} />
          </div>

          <h2>Create Your Account</h2>
          <p>Join JobSphere and discover new opportunities.</p>
        </div>

        <form
          className="register-form"
          onSubmit={handleRegister}
        >

          <label>Register As</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="Job Seeker">Job Seeker</option>
            <option value="Recruiter">Recruiter</option>
          </select>

          <label>Full Name</label>
          <div className="register-input">
            <User size={19} />
            <input
              type="text"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

          <label>Email Address</label>
          <div className="register-input">
            <Mail size={19} />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {role === "Recruiter" && (
            <>
              <label>Company Name</label>
              <div className="register-input">
                <BriefcaseBusiness size={19} />
                <input
                  type="text"
                  placeholder="Enter company name"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  required
                />
              </div>
            </>
          )}

          <label>Password</label>
          <div className="register-input">
            <Lock size={19} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="register-password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff size={19} />
              ) : (
                <Eye size={19} />
              )}
            </button>
          </div>

          <label>Confirm Password</label>
          <div className="register-input">
            <Lock size={19} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <p className="register-error">{error}</p>
          )}

          <label className="terms-label">
            <input type="checkbox" required />
            I agree to the Terms and Conditions
          </label>

          <button
            type="submit"
            className="register-submit"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        <div className="register-footer">
          Already have an account? <Link to="/login">Login</Link>
        </div>

      </div>
    </div>
  );
}

export default Register;
