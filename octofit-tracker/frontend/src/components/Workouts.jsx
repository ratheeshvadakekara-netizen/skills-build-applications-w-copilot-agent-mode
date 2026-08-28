import { useState, useEffect } from 'react';
import { apiClient } from '../utils/apiClient';
import './Workouts.css';

export default function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchWorkouts();
  }, []);

  const fetchWorkouts = async () => {
    try {
      setLoading(true);
      const data = await apiClient.workouts.getAll();
      const workoutList = Array.isArray(data) ? data : data.data || [];
      setWorkouts(workoutList);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="workouts-container"><p>Loading workouts...</p></div>;
  if (error) return <div className="workouts-container error"><p>Error: {error}</p></div>;

  return (
    <div className="workouts-container">
      <h1>💪 Workouts</h1>
      <div className="workouts-list">
        {workouts.length > 0 ? (
          workouts.map(workout => (
            <div key={workout._id} className="workout-card">
              <div className="workout-header">
                <h3>{workout.name}</h3>
                <span className={`status ${workout.completed ? 'completed' : 'pending'}`}>
                  {workout.completed ? '✓ Completed' : '⏳ Pending'}
                </span>
              </div>
              <div className="exercises">
                <p className="exercises-title">Exercises:</p>
                <ul>
                  {workout.exercises?.map((exercise, idx) => (
                    <li key={idx}>
                      {exercise.name} - {exercise.sets} sets × {exercise.reps} reps
                    </li>
                  ))}
                </ul>
              </div>
              <p className="date">{new Date(workout.date).toLocaleDateString()}</p>
            </div>
          ))
        ) : (
          <p>No workouts found</p>
        )}
      </div>
    </div>
  );
}
