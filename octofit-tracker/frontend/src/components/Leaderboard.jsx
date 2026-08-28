import { useState, useEffect } from 'react';
import { apiClient } from '../utils/apiClient';
import './Leaderboard.css';

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      setLoading(true);
      const data = await apiClient.leaderboard.getTop();
      const leaderboardList = Array.isArray(data) ? data : data.data || [];
      setLeaderboard(leaderboardList);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="leaderboard-container"><p>Loading leaderboard...</p></div>;
  if (error) return <div className="leaderboard-container error"><p>Error: {error}</p></div>;

  return (
    <div className="leaderboard-container">
      <h1>🏆 Leaderboard - Top Users by Calories</h1>
      <div className="leaderboard-table">
        <table>
          <thead>
            <tr>
              <th>Rank</th>
              <th>User</th>
              <th>Calories Burned</th>
              <th>Activities</th>
              <th>Distance (km)</th>
            </tr>
          </thead>
          <tbody>
            {leaderboard.length > 0 ? (
              leaderboard.map((entry, idx) => (
                <tr key={entry.user?._id || idx} className={idx === 0 ? 'top-rank' : ''}>
                  <td className="rank">#{entry.rank || idx + 1}</td>
                  <td className="user-name">{entry.user?.name || 'Unknown'}</td>
                  <td className="calories">{entry.totalCalories} kcal</td>
                  <td className="activities">{entry.totalActivities}</td>
                  <td className="distance">{entry.totalDistance.toFixed(1)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="no-data">No leaderboard data available</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
