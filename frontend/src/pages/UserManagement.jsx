import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./UserManagement.css";


function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("access");

      const response = await API.get("accounts/admin/users/",  {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUsers(response.data);
    } catch (error) {
      console.log("Users Error:", error.response?.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const updateUserStatus = async (userId, isActive) => {
    try {
      const token = localStorage.getItem("access");

      await API.put(
       `accounts/admin/users/${userId}/status/`,
        { is_active: isActive },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchUsers();
      alert("User status updated successfully!");
    } catch (error) {
      console.log("Update Error:", error.response?.data);
      alert("Unable to update user status.");
    }
  };

  if (loading) return <h3>Loading Users...</h3>;

 return (
  <div className="user-management">
    <h2>User Management</h2>

    <div className="user-table-container">
      <table className="user-table">
        <thead>
          <tr>
            <th>Username</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>

              <td>
                <span
                  className={`user-status ${
                    user.is_active ? "active" : "inactive"
                  }`}
                >
                  {user.is_active ? "Active" : "Inactive"}
                </span>
              </td>

              <td>
                <button
                  className="user-action-btn"
                  onClick={() =>
                    updateUserStatus(user.id, !user.is_active)
                  }
                >
                  {user.is_active ? "Deactivate" : "Activate"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
}

export default UserManagement;