import React from 'react';
import './UserList.css';

const UserList = ({ users, onDelete }) => {
  if (!users || users.length === 0) {
    return <div className="no-data">No users found</div>;
  }

  return (
    <div className="user-list">
      {users.map((user) => (
        <div key={user.id} className="user-item">
          <div className="user-info">
            <h3>{user.fullName}</h3>
            <p>Email: {user.email}</p>
            <p>Role: {user.role}</p>
            <p>Status: {user.status}</p>
          </div>
          <div className="user-actions">
            <button 
              className="btn btn-edit"
              onClick={() => window.location.href = `/users/${user.id}/edit`}
            >
              Edit
            </button>
            <button 
              className="btn btn-delete"
              onClick={() => onDelete(user.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default UserList;
