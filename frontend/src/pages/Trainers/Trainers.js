import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getTrainers, deleteTrainer } from '../../api/trainers';
import TrainerList from '../../components/trainers/TrainerList/TrainerList';
import './Trainers.css';

const Trainers = () => {
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTrainers = async () => {
      try {
        const response = await getTrainers();
        setTrainers(response.data);
      } catch (err) {
        toast.error('Failed to fetch trainers');
      } finally {
        setLoading(false);
      }
    };
    fetchTrainers();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteTrainer(id);
      setTrainers(trainers.filter(trainer => trainer.id !== id));
      toast.success('Trainer deleted successfully');
    } catch (err) {
      toast.error('Failed to delete trainer');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="trainers-page">
      <div className="page-header">
        <h1>Trainers</h1>
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/trainers/new')}
        >
          Add New Trainer
        </button>
      </div>

      <TrainerList trainers={trainers} onDelete={handleDelete} />
    </div>
  );
};

export default Trainers;