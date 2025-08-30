import React from 'react';
import './TrainerList.css';

const TrainerList = ({ trainers, onDelete }) => {
  if (!trainers || trainers.length === 0) {
    return <div className="no-data">No trainers found</div>;
  }

  return (
    <div className="trainer-list">
      {trainers.map((trainer) => (
        <div key={trainer.id} className="trainer-item">
          <div className="trainer-info">
            <h3>{trainer.fullName}</h3>
            <p>Email: {trainer.email}</p>
            <p>Role: {trainer.role}</p>
            <p>Status: {trainer.status}</p>
          </div>
          <div className="trainer-actions">
            <button 
              className="btn btn-edit"
              onClick={() => window.location.href = `/trainers/${trainer.id}/edit`}
            >
              Edit
            </button>
            <button 
              className="btn btn-delete"
              onClick={() => onDelete(trainer.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TrainerList;
