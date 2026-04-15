import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  // BUG #1: This useEffect is missing a dependency array!
  // It will cause an infinite loop of API calls
  useEffect(() => {
    console.log('Checking authentication status...');
    
    // Check if we're coming back from OAuth callback
    const params = new URLSearchParams(window.location.search);
    const callbackToken = params.get('token');
    
    // Store token from callback if present
    if (callbackToken) {
      localStorage.setItem('authToken', callbackToken);
      setIsLoggedIn(true);
      setUser({ id: '123', email: 'user@example.com' });
      // Clean up URL
      window.history.replaceState({}, document.title, window.location.pathname);
    } else {
      // Check if already logged in
      const token = localStorage.getItem('authToken');
      if (token) {
        setIsLoggedIn(true);
        setUser({ id: '123', email: 'user@example.com' });
      }
    }
  }); // ❌ BUG: Missing dependency array [] - this runs on EVERY render!

  useEffect(() => {
    if (isLoggedIn) {
      setLoading(true);
      
      // Try to fetch protected data
      fetch('http://localhost:5000/api/data', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        }
      })
        .then(res => res.json())
        .then(data => {
          setData(data);
          setLoading(false);
        })
        .catch(err => {
          console.error('Error fetching data:', err);
          setLoading(false);
        });
    }
  }, [isLoggedIn]);

  const handleLogin = () => {
    // Redirect to backend OAuth flow
    window.location.href = 'http://localhost:5000/auth/login';
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    setIsLoggedIn(false);
    setUser(null);
    setData([]);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🔐 Debugging Exercise Dashboard</h1>
        
        {isLoggedIn ? (
          <div className="user-section">
            <p>Welcome, {user?.email}!</p>
            <button onClick={handleLogout} className="btn btn-danger">Logout</button>
          </div>
        ) : (
          <button onClick={handleLogin} className="btn btn-primary">Login</button>
        )}
      </header>

      <main className="content">
        {!isLoggedIn && (
          <div className="login-prompt">
            <p>Click the login button above to authenticate.</p>
          </div>
        )}

        {isLoggedIn && loading && <p>Loading data...</p>}

        {isLoggedIn && !loading && data.length > 0 && (
          <div className="data-display">
            <h2>Protected Data:</h2>
            <ul>
              {data.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {isLoggedIn && !loading && data.length === 0 && (
          <p>No data available.</p>
        )}
      </main>
    </div>
  );
}

export default App;
