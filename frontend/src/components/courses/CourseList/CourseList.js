import React from 'react';
import { useNavigate } from 'react-router-dom';
import CourseCard from '../CourseCard/CourseCard';
import './CourseList.css';

const CourseList = ({ courses, onDelete }) => {
  const navigate = useNavigate();

  return (
    <div className="course-list">
      {courses.map(course => (
        <CourseCard
          key={course.id}
          course={course}
          onEdit={() => navigate(`/courses/${course.id}/edit`)}
          onDelete={() => onDelete(course.id)}
        />
      ))}
    </div>
  );
};

export default CourseList;