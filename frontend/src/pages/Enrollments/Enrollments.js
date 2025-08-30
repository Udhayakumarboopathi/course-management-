import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getEnrollments, deleteEnrollment } from '../../api/enrollments';
import EnrollmentList from '../../components/enrollments/EnrollmentList/EnrollmentList';
import './Enrollments.css';

const Enrollments = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEnrollments = async () => {
      try {
        const response = await getEnrollments();
        setEnrollments(response.data);
      } catch (err) {
        toast.error('Failed to fetch enrollments');
      } finally {
        setLoading(false);
      }
    };
    fetchEnrollments();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteEnrollment(id);
      setEnrollments(enrollments.filter(enrollment => enrollment.id !== id));
      toast.success('Enrollment deleted successfully');
    } catch (err) {
      toast.error('Failed to delete enrollment');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="enrollments-page">
      <div className="page-header">
        <h1>Enrollments</h1>
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/enrollments/new')}
        >
          Add New Enrollment
        </button>
      </div>

      <EnrollmentList enrollments={enrollments} onDelete={handleDelete} />
    </div>
  );
};

export default Enrollments;