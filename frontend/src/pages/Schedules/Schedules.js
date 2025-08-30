import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getSchedules, deleteSchedule } from '../../api/schedules';
import ScheduleList from '../../components/schedules/ScheduleList/ScheduleList';
import './Schedules.css';

const Schedules = () => {
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSchedules = async () => {
      try {
        const response = await getSchedules();
        setSchedules(response.data);
      } catch (err) {
        toast.error('Failed to fetch schedules');
      } finally {
        setLoading(false);
      }
    };
    fetchSchedules();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteSchedule(id);
      setSchedules(schedules.filter(schedule => schedule.id !== id));
      toast.success('Schedule deleted successfully');
    } catch (err) {
      toast.error('Failed to delete schedule');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="schedules-page">
      <div className="page-header">
        <h1>Schedules</h1>
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/schedules/new')}
        >
          Add New Schedule
        </button>
      </div>

      <ScheduleList schedules={schedules} onDelete={handleDelete} />
    </div>
  );
};

export default Schedules;