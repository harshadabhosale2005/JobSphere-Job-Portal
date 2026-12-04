
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  User, Mail, Lock, Eye, EyeOff, BriefcaseBusiness
} from "lucide-react";
import "./Register.css";

function Register() {
  const [role, setRole] = useState("Job Seeker");
  const [showPassword, setShowPassword] = useState(false);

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

        <form className="register-form">

          <label>Register As</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option>Job Seeker</option>
            <option>Recruiter</option>
          </select>

          <label>Full Name</label>
          <div className="register-input">
            <User size={19} />
            <input type="text" placeholder="Enter your full name" required />
          </div>

          <label>Email Address</label>
          <div className="register-input">
            <Mail size={19} />
            <input type="email" placeholder="Enter your email" required />
          </div>

          {role === "Recruiter" && (
            <>
              <label>Company Name</label>
              <div className="register-input">
                <BriefcaseBusiness size={19} />
                <input
                  type="text"
                  placeholder="Enter company name"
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
              required
            />
            <button
              type="button"
              className="register-password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>

          <label>Confirm Password</label>
          <div className="register-input">
            <Lock size={19} />
            <input
              type="password"
              placeholder="Confirm your password"
              required
            />
          </div>

          <label className="terms-label">
            <input type="checkbox" required />
            I agree to the Terms and Conditions
          </label>

          <button type="submit" className="register-submit">
            Create Account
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
