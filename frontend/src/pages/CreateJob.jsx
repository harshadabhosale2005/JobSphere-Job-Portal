
import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./CreateJob.css";

function CreateJob() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    skills: "",
    experience: "",
    salary_range: "",
    location: "",
    employment_type: "FULL_TIME",
    vacancies: 1,
    deadline: "",
  });

  const [message, setMessage] = useState("");
  const [categories, setCategories] = useState([]);
  const [companyName, setCompanyName] = useState("");
  const [loadingCompany, setLoadingCompany] = useState(true);

  // Fetch Categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await API.get("accounts/admin/categories/");
        setCategories(
          Array.isArray(response.data) ? response.data : []
        );
      } catch (error) {
        console.log("Category Fetch Error:", error.response?.data);
      }
    };

    fetchCategories();
  }, []);

  // Fetch Company Name
  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const response = await API.get("accounts/company-profile/");
        setCompanyName(response.data.company_name || "");
      } catch (error) {
        console.log("Company Fetch Error:", error.response?.data);
      } finally {
        setLoadingCompany(false);
      }
    };

    fetchCompany();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      await API.post("accounts/jobs/", {
        ...formData,
        vacancies: Number(formData.vacancies),
      });

      setMessage("Job posted successfully!");

      setFormData({
        title: "",
        description: "",
        category: "",
        skills: "",
        experience: "",
        salary_range: "",
        location: "",
        employment_type: "FULL_TIME",
        vacancies: 1,
        deadline: "",
      });
    } catch (error) {
      console.log("Create Job Error:", error.response?.data);
      setMessage(
        error.response?.data?.message ||
        "Unable to post job. Please check the details."
      );
    }
  };

  if (loadingCompany) {
    return <h3>Loading Company Profile...</h3>;
  }

  return (
    <div className="create-job-page">
      <div className="create-job-card">
        <h2>Create New Job</h2>
        <p>Enter the details to publish a job opportunity</p>

        {message && <div className="job-message">{message}</div>}

        <form onSubmit={handleSubmit}>
          <label>Company Name</label>
          <input
            type="text"
            value={companyName}
            readOnly
            placeholder="Complete your Company Profile first"
            required
          />

          <label>Job Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Python Developer"
            required
          />

          <label>Job Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter job description"
            rows="5"
            required
          />

          <label>Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Job Category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>

          <label>Required Skills</label>
          <input
            type="text"
            name="skills"
            value={formData.skills}
            onChange={handleChange}
            placeholder="Python, Django, SQL"
            required
          />

          <label>Experience</label>
          <input
            type="text"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            placeholder="e.g. Fresher"
            required
          />

          <label>Salary Range</label>
          <input
            type="text"
            name="salary_range"
            value={formData.salary_range}
            onChange={handleChange}
            placeholder="e.g. 15000-25000"
          />

          <label>Job Location</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g. Pune"
            required
          />

          <label>Employment Type</label>
          <select
            name="employment_type"
            value={formData.employment_type}
            onChange={handleChange}
          >
            <option value="FULL_TIME">Full Time</option>
            <option value="PART_TIME">Part Time</option>
            <option value="INTERNSHIP">Internship</option>
            <option value="CONTRACT">Contract</option>
          </select>

          <label>Number of Vacancies</label>
          <input
            type="number"
            name="vacancies"
            min="1"
            value={formData.vacancies}
            onChange={handleChange}
            required
          />

          <label>Application Deadline</label>
          <input
            type="date"
            name="deadline"
            value={formData.deadline}
            onChange={handleChange}
            required
          />

          <button type="submit">Publish Job</button>
        </form>
      </div>
    </div>
  );
}

export default CreateJob;
