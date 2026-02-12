import { useState } from "react";
import { useNavigate } from "react-router-dom";

function UserTable({ users }) {
  
  const [hoveredUser, setHoveredUser] = useState(null);
  const navigate = useNavigate();

  return (
    <div style={{ marginTop: "30px" }}>

      <h3>Registered Users ({users.length})</h3>

      {/* If no records */}
      {users.length === 0 ? (
        <div
          style={{
            padding: "15px",
            backgroundColor: "#f4f4f4",
            borderRadius: "6px",
            width: "300px",
            textAlign: "center",
            color: "#666"
          }}
        >
          No records found
        </div>
      ) : (

        /* Table only shows if users exist */
        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginTop: "15px",
              backgroundColor: "#ffffff",
              boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#f9f9f9" }}>
                <th style={thStyle}>ID</th>
                <th style={thStyle}>Name</th>
                <th style={thStyle}>Email</th>
                <th style={thStyle}>Phone</th>
                <th style={thStyle}>State</th>
                <th style={thStyle}>Gender</th>
              </tr>
            </thead>

            <tbody>
              {users.map(user => (
                <tr
                  key={user.id}
                  onMouseEnter={() => setHoveredUser(user)}
                  onMouseLeave={() => setHoveredUser(null)}
                  style={{
                    borderBottom: "1px solid #eee",
                    cursor: "pointer"
                  }}
                >
                  <td
                      style={{ color: "blue", cursor: "pointer" }}
                      onClick={() => navigate(`/user/${user.id}`)}
                  >
                      {user.id}
                  </td>
                  <td style={tdStyle}>{user.name}</td>
                  <td style={tdStyle}>{user.email}</td>
                  <td style={tdStyle}>{user.phone}</td>
                  <td style={tdStyle}>{user.state}</td>
                  <td style={tdStyle}>{user.gender}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Popup Box */}
      {hoveredUser && (
        <div
          style={{
            position: "fixed",
            top: "100px",
            right: "50px",
            backgroundColor: "#f9f9f9",
            padding: "15px",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            width: "250px",
            fontSize: "14px"
          }}
        >
          <h4 style={{ marginTop: 0 }}>User Details</h4>
          <p><strong>ID:</strong> {hoveredUser.id}</p>
          <p><strong>Name:</strong> {hoveredUser.name}</p>
          <p><strong>Email:</strong> {hoveredUser.email}</p>
          <p><strong>Phone:</strong> {hoveredUser.phone}</p>
          <p><strong>State:</strong> {hoveredUser.state}</p>
          <p><strong>Gender:</strong> {hoveredUser.gender}</p>
          <p><strong>Address:</strong> {hoveredUser.address}</p>
        </div>
      )}

    </div>
  );
}

/* Simple reusable styles */
const thStyle = {
  padding: "10px",
  textAlign: "left",
  fontSize: "14px"
};

const tdStyle = {
  padding: "8px",
  fontSize: "13px"
};

export default UserTable;
