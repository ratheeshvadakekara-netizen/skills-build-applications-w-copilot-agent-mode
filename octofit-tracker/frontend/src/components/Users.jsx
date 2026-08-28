import { useState, useEffect } from 'react';
import { apiClient } from '../utils/apiClient';
import './Users.css';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await apiClient.users.getAll();
      const userList = Array.isArray(data) ? data : data.data || [];
      setUsers(userList);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="users-container"><p>Loading users...</p></div>;
  if (error) return <div className="users-container error"><p>Error: {error}</p></div>;

  return (
    <div className="users-container">
      <h1>👥 Users</h1>
      <div className="users-grid">
        {users.length > 0 ? (
          users.map(user => (
            <div key={user._id} className="user-card">
              <h3>{user.name}</h3>
              <p className="email">{user.email}</p>
              {user.bio && <p className="bio">{user.bio}</p>}
            </div>
          ))
        ) : (
          <p>No users found</p>
        )}
      </div>
    </div>
  );
}
