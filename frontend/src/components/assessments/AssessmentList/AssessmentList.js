import React from 'react';
import './AssessmentList.css';

const AssessmentList = ({ assessments, onDelete }) => {
  if (!assessments || assessments.length === 0) {
    return <div className="no-data">No assessments found</div>;
  }

  return (
    <div className="assessment-list">
      {assessments.map((assessment) => (
        <div key={assessment.id} className="assessment-item">
          <div className="assessment-info">
            <h3>{assessment.title}</h3>
            <p>{assessment.description}</p>
            <p>Course: {assessment.courseTitle}</p>
            <p>Max Score: {assessment.maxScore}</p>
            <p>Due Date: {new Date(assessment.dueDate).toLocaleDateString()}</p>
          </div>
          <div className="assessment-actions">
            <button 
              className="btn btn-edit"
              onClick={() => window.location.href = `/assessments/${assessment.id}/edit`}
            >
              Edit
            </button>
            <button 
              className="btn btn-delete"
              onClick={() => onDelete(assessment.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AssessmentList;
