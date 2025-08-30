import React from 'react';
import './ScheduleList.css';

const ScheduleList = ({ schedules, onDelete }) => {
  if (!schedules || schedules.length === 0) {
    return <div className="no-data">No schedules found</div>;
  }

  return (
    <div className="schedule-list">
      {schedules.map((schedule) => (
        <div key={schedule.id} className="schedule-item">
          <div className="schedule-info">
            <h3>{schedule.title}</h3>
            <p>Course: {schedule.courseTitle}</p>
            <p>Start: {new Date(schedule.startTime).toLocaleString()}</p>
            <p>End: {new Date(schedule.endTime).toLocaleString()}</p>
            <p>Type: {schedule.type}</p>
          </div>
          <div className="schedule-actions">
            <button 
              className="btn btn-edit"
              onClick={() => window.location.href = `/schedules/${schedule.id}/edit`}
            >
              Edit
            </button>
            <button 
              className="btn btn-delete"
              onClick={() => onDelete(schedule.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ScheduleList;