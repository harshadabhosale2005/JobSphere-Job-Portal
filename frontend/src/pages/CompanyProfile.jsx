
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

  const [isProfileCreated, setIsProfileCreated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get("accounts/company-profile/");
        setProfile(response.data);
        setIsProfileCreated(true);
      } catch (error) {
        if (error.response?.status === 404) {
          setIsProfileCreated(false);
        } else {
          console.log("Company Profile Error:", error.response?.data);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      if (isProfileCreated) {
        await API.put("accounts/company-profile/", profile);
        setMessage("Company profile updated successfully!");
      } else {
        await API.post("accounts/company-profile/", profile);
        setIsProfileCreated(true);
        setMessage("Company profile created successfully!");
      }
    } catch (error) {
      console.log("Company Profile Save Error:", error.response?.data);

      const errorData = error.response?.data;
      setMessage(
        errorData?.message ||
        JSON.stringify(errorData) ||
        "Unable to save company profile."
      );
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

          <button type="submit">
            {isProfileCreated ? "Update Profile" : "Create Profile"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CompanyProfile;
