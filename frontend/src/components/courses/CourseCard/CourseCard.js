import React from 'react';
import './CourseCard.css';

const CourseCard = ({ course, onEdit, onDelete }) => {
  return (
    <div className="course-card">
      <div className="course-header">
        <h3>{course.courseTitle}</h3>
        <span className={`status-badge ${course.status.toLowerCase()}`}>
          {course.status}
        </span>
      </div>
      
      <div className="course-body">
        <p className="course-description">{course.description}</p>
        
        <div className="course-meta">
          <div className="meta-item">
            <span className="meta-label">Trainer:</span>
            <span className="meta-value">{course.trainerName}</span>
          </div>
          
          <div className="meta-item">
            <span className="meta-label">Duration:</span>
            <span className="meta-value">{course.courseDuration}</span>
          </div>
          
          <div className="meta-item">
            <span className="meta-label">Price:</span>
            <span className="meta-value">${course.price}</span>
          </div>
        </div>
      </div>
      
      <div className="course-actions">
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

export default CourseCard;