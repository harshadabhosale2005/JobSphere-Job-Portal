
import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./JobSeekerProfile.css";

function JobSeekerProfile() {
  const [profileExists, setProfileExists] = useState(false);

  const [formData, setFormData] = useState({
    date_of_birth: "",
    gender: "",
    address: "",
    city: "",
    state: "",
    education: "",
    skills: "",
    experience: "",
    profile_picture: null,
    resume: null,
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("access");

        const response = await API.get("accounts/seeker-profile/", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setFormData((prev) => ({
          ...prev,
          ...response.data,
          profile_picture: null,
          resume: null,
        }));

        setProfileExists(true);

      } catch (error) {
        if (error.response?.status === 404) {
          setProfileExists(false);
        } else {
          console.log("Profile Error:", error.response?.data);
        }
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("access");
    const data = new FormData();

    Object.keys(formData).forEach((key) => {
      if (formData[key] !== null) {
        data.append(key, formData[key]);
      }
    });

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      if (profileExists) {
        await API.put("accounts/seeker-profile/", data, config);
        alert("Profile Updated Successfully!");
      } else {
        await API.post("accounts/seeker-profile/", data, config);
        setProfileExists(true);
        alert("Profile Created Successfully!");
      }

    } catch (error) {
      console.log("Profile Save Error:", error.response?.data);
      alert("Unable to save profile. Please check the details.");
    }
  };

 return (
  <div className="profile-container">
    <div className="profile-header">
      <h1>Complete Your Profile</h1>
      <p>Build your professional profile to get better job opportunities.</p>
    </div>

    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Profile Picture</label>
        <input type="file" name="profile_picture"
          accept="image/*" onChange={handleChange} />
      </div>

      <div className="form-group">
        <label>Date of Birth</label>
        <input type="date" name="date_of_birth"
          value={formData.date_of_birth || ""}
          onChange={handleChange} />
      </div>

      <div className="form-group">
        <label>Gender</label>
        <select name="gender" value={formData.gender || ""}
          onChange={handleChange}>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="form-group full-width">
        <label>Address</label>
        <textarea name="address"
          placeholder="Enter your full address"
          value={formData.address || ""}
          onChange={handleChange} />
      </div>

      <div className="form-group">
        <label>City</label>
        <input type="text" name="city"
          placeholder="Enter your city"
          value={formData.city || ""}
          onChange={handleChange} />
      </div>

      <div className="form-group">
        <label>State</label>
        <input type="text" name="state"
          placeholder="Enter your state"
          value={formData.state || ""}
          onChange={handleChange} />
      </div>

      <div className="form-group full-width">
        <label>Education</label>
        <textarea name="education"
          placeholder="Enter your education details"
          value={formData.education || ""}
          onChange={handleChange} />
      </div>

      <div className="form-group full-width">
        <label>Skills</label>
        <textarea name="skills"
          placeholder="Example: Python, Django, React, SQL"
          value={formData.skills || ""}
          onChange={handleChange} />
      </div>

      <div className="form-group full-width">
        <label>Experience</label>
        <textarea name="experience"
          placeholder="Describe your experience"
          value={formData.experience || ""}
          onChange={handleChange} />
      </div>

      <div className="form-group full-width">
        <label>Upload Resume (PDF)</label>
        <input type="file" name="resume"
          accept=".pdf" onChange={handleChange} />
      </div>

      <div className="form-actions">
        <button type="submit">
          {profileExists ? "Update Profile" : "Save Profile"}
        </button>
      </div>
    </form>
  </div>
);
}

export default JobSeekerProfile;
