import { useState, useEffect } from 'react';
import { apiClient } from '../utils/apiClient';
import './Teams.css';

export default function Teams() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    try {
      setLoading(true);
      const data = await apiClient.teams.getAll();
      const teamList = Array.isArray(data) ? data : data.data || [];
      setTeams(teamList);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="teams-container"><p>Loading teams...</p></div>;
  if (error) return <div className="teams-container error"><p>Error: {error}</p></div>;

  return (
    <div className="teams-container">
      <h1>👨‍👩‍👧 Teams</h1>
      <div className="teams-grid">
        {teams.length > 0 ? (
          teams.map(team => (
            <div key={team._id} className="team-card">
              <h3>{team.name}</h3>
              {team.description && <p className="description">{team.description}</p>}
              <p className="members">Members: {team.members?.length || 0}</p>
            </div>
          ))
        ) : (
          <p>No teams found</p>
        )}
      </div>
    </div>
  );
}
