/**
 * API utility for Codespaces-aware URL construction
 * Automatically detects if running in GitHub Codespaces and uses appropriate API URL
 */

const getApiBaseUrl = () => {
  const codespaceNameEnv = import.meta.env.VITE_CODESPACE_NAME;
  
  // If VITE_CODESPACE_NAME is set, use Codespaces URL format
  if (codespaceNameEnv && codespaceNameEnv !== 'undefined' && codespaceNameEnv !== '') {
    return `https://${codespaceNameEnv}-8000.app.github.dev`;
  }
  
  // Fallback to localhost for local development
  return import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';
};

const API_BASE_URL = getApiBaseUrl();

export const apiClient = {
  baseUrl: API_BASE_URL,

  /**
   * Generic fetch wrapper with error handling
   */
  async fetch(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    
    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error(`API Error [${endpoint}]:`, error);
      throw error;
    }
  },

  /**
   * Endpoints
   */
  users: {
    getAll: () => apiClient.fetch('/api/users'),
    getById: (id) => apiClient.fetch(`/api/users/${id}`),
    create: (data) => apiClient.fetch('/api/users', { method: 'POST', body: JSON.stringify(data) }),
  },

  teams: {
    getAll: () => apiClient.fetch('/api/teams'),
    getById: (id) => apiClient.fetch(`/api/teams/${id}`),
    create: (data) => apiClient.fetch('/api/teams', { method: 'POST', body: JSON.stringify(data) }),
  },

  activities: {
    getAll: () => apiClient.fetch('/api/activities'),
    getByUser: (userId) => apiClient.fetch(`/api/activities/user/${userId}`),
    create: (data) => apiClient.fetch('/api/activities', { method: 'POST', body: JSON.stringify(data) }),
  },

  workouts: {
    getAll: () => apiClient.fetch('/api/workouts'),
    getByUser: (userId) => apiClient.fetch(`/api/workouts/user/${userId}`),
    create: (data) => apiClient.fetch('/api/workouts', { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => apiClient.fetch(`/api/workouts/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  },

  leaderboard: {
    getTop: () => apiClient.fetch('/api/leaderboard'),
  },

  health: {
    check: () => apiClient.fetch('/api/health'),
  },
};
