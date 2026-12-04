
import React, { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import API from "../services/api";
import "./JobCategoryManagement.css";

function JobCategoryManagement() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchCategories = async () => {
    try {
      const response = await API.get("accounts/admin/categories/");
      setCategories(response.data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to load categories.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const resetForm = () => {
    setName("");
    setDescription("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const categoryData = { name, description };

    try {
      if (editingId) {
        await API.put(
          `accounts/admin/categories/${editingId}/`,
          categoryData
        );
        setSuccess("Category updated successfully.");
      } else {
        await API.post("accounts/admin/categories/", categoryData);
        setSuccess("Category added successfully.");
      }

      resetForm();
      fetchCategories();
    } catch (err) {
      const errorData = err.response?.data;
      setError(
        errorData?.name?.[0] ||
        errorData?.detail ||
        "Something went wrong. Please try again."
      );
    }
  };

  const handleEdit = (category) => {
    setEditingId(category.id);
    setName(category.name);
    setDescription(category.description || "");
    setSuccess("");
    setError("");
  };

  const handleDelete = async (categoryId) => {
    if (!window.confirm("Are you sure you want to delete this category?")) {
      return;
    }

    try {
      await API.delete(`accounts/admin/categories/${categoryId}/`);
      setSuccess("Category deleted successfully.");
      fetchCategories();

      if (editingId === categoryId) {
        resetForm();
      }
    } catch (err) {
      setError("Unable to delete category.");
    }
  };

  return (
    <div className="category-page">
      <div className="category-header">
        <div>
          <h2>Job Category Management</h2>
          <p>Add and manage job categories on JobSphere.</p>
        </div>
        <span className="category-count">
          Total Categories: {categories.length}
        </span>
      </div>

      {success && <p className="category-success">{success}</p>}
      {error && <p className="category-error">{error}</p>}

      <div className="category-content">
        <div className="category-form-card">
          <h3>{editingId ? "Edit Category" : "Add New Category"}</h3>

          <form onSubmit={handleSubmit}>
            <label>Category Name</label>
            <input
              type="text"
              placeholder="Enter category name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label>Description</label>
            <textarea
              placeholder="Enter category description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="4"
            />

            <button type="submit" className="category-submit-btn">
              <Plus size={18} />
              {editingId ? "Update Category" : "Add Category"}
            </button>

            {editingId && (
              <button
                type="button"
                className="category-cancel-btn"
                onClick={resetForm}
              >
                <X size={18} /> Cancel
              </button>
            )}
          </form>
        </div>

        <div className="category-list-card">
          <h3>Existing Categories</h3>

          {loading ? (
            <p className="category-empty">Loading categories...</p>
          ) : categories.length === 0 ? (
            <p className="category-empty">No categories added yet.</p>
          ) : (
            <div className="category-list">
              {categories.map((category) => (
                <div className="category-item" key={category.id}>
                  <div className="category-info">
                    <h4>{category.name}</h4>
                    <p>{category.description || "No description provided."}</p>
                  </div>

                  <div className="category-actions">
                    <button
                      type="button"
                      className="category-edit-btn"
                      onClick={() => handleEdit(category)}
                      title="Edit category"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      type="button"
                      className="category-delete-btn"
                      onClick={() => handleDelete(category.id)}
                      title="Delete category"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default JobCategoryManagement;
