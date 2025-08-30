import React from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/common/Card';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();

  const stats = [
    { title: 'Courses', value: 24, link: '/courses' },
    { title: 'Users', value: 156, link: '/users' },
    { title: 'Trainers', value: 18, link: '/trainers' },
    { title: 'Enrollments', value: 342, link: '/enrollments' }
  ];

  return (
    <div className="dashboard">
      <h1 className="page-title">Dashboard</h1>
      
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <Card 
            key={index}
            title={stat.title}
            value={stat.value}
            onClick={() => navigate(stat.link)}
          />
        ))}
      </div>

      <div className="recent-activities">
        <h2>Recent Activities</h2>
        <div className="activities-list">
          {/* Recent activities would be rendered here */}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;