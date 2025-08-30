import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getCourses, deleteCourse } from '../../api/courses';
import CourseList from '../../components/courses/CourseList/CourseList';
import './Courses.css';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await getCourses();
        setCourses(response.data);
      } catch (err) {
        toast.error('Failed to fetch courses');
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteCourse(id);
      setCourses(courses.filter(course => course.id !== id));
      toast.success('Course deleted successfully');
    } catch (err) {
      toast.error('Failed to delete course');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="courses-page">
      <div className="page-header">
        <h1>Courses</h1>
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/courses/new')}
        >
          Add New Course
        </button>
      </div>

      <CourseList courses={courses} onDelete={handleDelete} />
    </div>
  );
};

export default Courses;