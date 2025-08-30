import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getUsers, deleteUser } from '../../api/users';
import UserList from '../../components/users/UserList/UserList';
import './Users.css';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await getUsers();
        setUsers(response.data);
      } catch (err) {
        toast.error('Failed to fetch users');
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteUser(id);
      setUsers(users.filter(user => user.id !== id));
      toast.success('User deleted successfully');
    } catch (err) {
      toast.error('Failed to delete user');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="users-page">
      <div className="page-header">
        <h1>Users</h1>
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/users/new')}
        >
          Add New User
        </button>
      </div>

      <UserList users={users} onDelete={handleDelete} />
    </div>
  );
};

export default Users;