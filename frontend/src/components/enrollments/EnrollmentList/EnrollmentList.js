import React from 'react';
import './EnrollmentList.css';

const EnrollmentList = ({ enrollments, onDelete }) => {
  if (!enrollments || enrollments.length === 0) {
    return <div className="no-data">No enrollments found</div>;
  }

  return (
    <div className="enrollment-list">
      {enrollments.map((enrollment) => (
        <div key={enrollment.id} className="enrollment-item">
          <div className="enrollment-info">
            <h3>Enrollment #{enrollment.id}</h3>
            <p>Student: {enrollment.studentName}</p>
            <p>Course: {enrollment.courseTitle}</p>
            <p>Status: {enrollment.status}</p>
            <p>Enrollment Date: {new Date(enrollment.enrollmentDate).toLocaleDateString()}</p>
          </div>
          <div className="enrollment-actions">
            <button 
              className="btn btn-edit"
              onClick={() => window.location.href = `/enrollments/${enrollment.id}/edit`}
            >
              Edit
            </button>
            <button 
              className="btn btn-delete"
              onClick={() => onDelete(enrollment.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EnrollmentList;
