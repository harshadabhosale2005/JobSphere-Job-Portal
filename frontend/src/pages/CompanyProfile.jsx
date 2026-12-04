
import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./CompanyProfile.css";

function CompanyProfile() {
  const [profile, setProfile] = useState({
    company_name: "",
    description: "",
    location: "",
    website: "",
  });

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get("accounts/company-profile/");
        setProfile(response.data);
      } catch (error) {
        console.log("Company Profile:", error.response?.data);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.put("accounts/company-profile/", profile);
      setMessage("Company profile updated successfully!");
    } catch (error) {
      setMessage("Unable to update company profile.");
      console.log(error.response?.data);
    }
  };

  if (loading) return <h3>Loading Company Profile...</h3>;

  return (
    <div className="company-profile-page">
      <div className="company-profile-card">
        <h2>Company Profile</h2>
        <p>Manage your company information</p>

        {message && <div className="profile-message">{message}</div>}

        <form onSubmit={handleSubmit}>
          <label>Company Name</label>
          <input
            type="text"
            name="company_name"
            value={profile.company_name || ""}
            onChange={handleChange}
            placeholder="Enter company name"
            required
          />

          <label>Company Description</label>
          <textarea
            name="description"
            value={profile.description || ""}
            onChange={handleChange}
            placeholder="Describe your company"
            rows="5"
          />

          <label>Company Location</label>
          <input
            type="text"
            name="location"
            value={profile.location || ""}
            onChange={handleChange}
            placeholder="Enter company location"
          />

          <label>Company Website</label>
          <input
            type="url"
            name="website"
            value={profile.website || ""}
            onChange={handleChange}
            placeholder="https://example.com"
          />

          <button type="submit">Save Changes</button>
        </form>
      </div>
    </div>
  );
}

export default CompanyProfile;
