import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Users from './components/Users';
import Teams from './components/Teams';
import Activities from './components/Activities';
import Workouts from './components/Workouts';
import Leaderboard from './components/Leaderboard';
import { apiClient } from './utils/apiClient';
import './App.css';

function App() {
  const [apiStatus, setApiStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkApiHealth();
  }, []);

  const checkApiHealth = async () => {
    try {
      const health = await apiClient.health.check();
      setApiStatus({
        connected: true,
        apiUrl: health.apiUrl,
        codespaceMode: health.codespaceMode,
      });
    } catch (err) {
      setApiStatus({
        connected: false,
        error: err.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <BrowserRouter>
      <div className="app">
        <header className="app-header">
          <div className="header-content">
            <h1>🐙 OctoFit Tracker</h1>
            <nav className="nav">
              <Link to="/" className="nav-link">Home</Link>
              <Link to="/users" className="nav-link">👥 Users</Link>
              <Link to="/teams" className="nav-link">👨‍👩‍👧 Teams</Link>
              <Link to="/activities" className="nav-link">🏃 Activities</Link>
              <Link to="/workouts" className="nav-link">💪 Workouts</Link>
              <Link to="/leaderboard" className="nav-link">🏆 Leaderboard</Link>
            </nav>
          </div>
          {!loading && (
            <div className={`api-status ${apiStatus?.connected ? 'connected' : 'disconnected'}`}>
              {apiStatus?.connected ? (
                <>
                  <span className="status-dot"></span>
                  API Connected {apiStatus?.codespaceMode && '(Codespaces)'}
                </>
              ) : (
                <>
                  <span className="status-dot error"></span>
                  API Disconnected
                </>
              )}
            </div>
          )}
        </header>

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home apiStatus={apiStatus} loading={loading} />} />
            <Route path="/users" element={<Users />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/workouts" element={<Workouts />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

function Home({ apiStatus, loading }) {
  return (
    <div className="home-container">
      <div className="hero">
        <h2>Welcome to OctoFit Tracker</h2>
        <p>Track your activities, manage teams, and compete on the leaderboard!</p>
      </div>

      <div className="status-section">
        <h3>System Status</h3>
        {loading ? (
          <p>Checking API connection...</p>
        ) : (
          <>
            <p className={apiStatus?.connected ? 'success' : 'error'}>
              {apiStatus?.connected ? '✓ API Connected' : '✗ API Disconnected'}
            </p>
            {apiStatus?.apiUrl && (
              <p className="api-url">API URL: <code>{apiStatus.apiUrl}</code></p>
            )}
            {apiStatus?.codespaceMode && (
              <p className="codespace-info">Running in GitHub Codespaces mode</p>
            )}
          </>
        )}
      </div>

      <div className="features">
        <div className="feature-card">
          <h3>👥 Users</h3>
          <p>Browse all registered fitness users</p>
        </div>
        <div className="feature-card">
          <h3>👨‍👩‍👧 Teams</h3>
          <p>Create and manage fitness teams</p>
        </div>
        <div className="feature-card">
          <h3>🏃 Activities</h3>
          <p>Track your fitness activities</p>
        </div>
        <div className="feature-card">
          <h3>💪 Workouts</h3>
          <p>Plan and log your workouts</p>
        </div>
        <div className="feature-card">
          <h3>🏆 Leaderboard</h3>
          <p>Compete with other fitness enthusiasts</p>
        </div>
      </div>
    </div>
  );
}

export default App
