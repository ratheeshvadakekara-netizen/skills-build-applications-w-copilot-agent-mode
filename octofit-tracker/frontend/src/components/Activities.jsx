import { useState, useEffect } from 'react';
import { apiClient } from '../utils/apiClient';
import './Activities.css';

export default function Activities() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    try {
      setLoading(true);
      const data = await apiClient.activities.getAll();
      const activityList = Array.isArray(data) ? data : data.data || [];
      setActivities(activityList);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="activities-container"><p>Loading activities...</p></div>;
  if (error) return <div className="activities-container error"><p>Error: {error}</p></div>;

  return (
    <div className="activities-container">
      <h1>🏃 Activities</h1>
      <div className="activities-list">
        {activities.length > 0 ? (
          activities.map(activity => (
            <div key={activity._id} className="activity-card">
              <div className="activity-header">
                <h3>{activity.type}</h3>
                <span className={`intensity ${activity.intensity}`}>{activity.intensity}</span>
              </div>
              <p className="duration">Duration: {activity.duration} mins</p>
              <p className="calories">Calories: {activity.calories} kcal</p>
              {activity.distance && <p className="distance">Distance: {activity.distance} km</p>}
              <p className="date">{new Date(activity.date).toLocaleDateString()}</p>
            </div>
          ))
        ) : (
          <p>No activities found</p>
        )}
      </div>
    </div>
  );
}
