import React from 'react';
import './UserCard.css';

const UserCard = ({ user, onEdit, onDelete }) => {
  return (
    <div className="user-card">
      <div className="user-header">
        <h3>{user.username}</h3>
        <span className={`role-badge ${user.role.toLowerCase()}`}>
          {user.role}
        </span>
      </div>
      
      <div className="user-body">
        <div className="user-info">
          <p className="email">{user.email}</p>
          <p className="phone">{user.phoneNumber || 'No phone number'}</p>
        </div>
      </div>
      
      <div className="user-actions">
        <button className="btn btn-sm btn-primary" onClick={onEdit}>
          Edit
        </button>
        <button className="btn btn-sm btn-danger" onClick={onDelete}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default UserCard;