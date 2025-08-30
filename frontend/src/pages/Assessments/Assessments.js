import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getAssessments, deleteAssessment } from '../../api/assessments';
import AssessmentList from '../../components/assessments/AssessmentList/AssessmentList';
import './Assessments.css';

const Assessments = () => {
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAssessments = async () => {
      try {
        const response = await getAssessments();
        setAssessments(response.data);
      } catch (err) {
        toast.error('Failed to fetch assessments');
      } finally {
        setLoading(false);
      }
    };
    fetchAssessments();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteAssessment(id);
      setAssessments(assessments.filter(assessment => assessment.id !== id));
      toast.success('Assessment deleted successfully');
    } catch (err) {
      toast.error('Failed to delete assessment');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="assessments-page">
      <div className="page-header">
        <h1>Assessments</h1>
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/assessments/new')}
        >
          Add New Assessment
        </button>
      </div>

      <AssessmentList assessments={assessments} onDelete={handleDelete} />
    </div>
  );
};

export default Assessments;