import React, { useState, useEffect } from 'react';
import { Button } from '@mui/material';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState('');

  // Function to handle user logout
  const handleLogout = () => {
    // Clear user data and update state
    setLoggedIn(false);
    setUsername('');
    // Remove authentication token from localStorage
    localStorage.removeItem('authToken');
  };

  useEffect(() => {
    // Check if user is logged in by retrieving the authentication token from localStorage
    const yourAuthToken = localStorage.getItem('authToken');
    const username = localStorage.getItem('username');
    if (yourAuthToken) {
      // If authentication token exists, set loggedIn to true
      setLoggedIn(true);
      // Perform any additional operations, like decoding token to get username, etc.
      // You can use libraries like jwt-decode for this purpose
      // For now, let's assume the username is stored in localStorage as well
      const storedUsername = username;
      if (storedUsername) {
        setUsername(storedUsername);
      }
    }
  }, []);

  return (
    <nav className="navbar" style={{ backgroundColor: '#2E8B57' }}>
      <div className="navbar-left">
        <div className="logo">
          {/* Added styling for the website name with a different color */}
          <h1 className="website-name" style={{ color: '#FFFFFF', fontSize: '24px', fontWeight: 'bold', margin: '0' }}>Web App For Mental Health Assessment</h1>
        </div>
      </div>
      <div className="navbar-right">
        <ul className="nav-links">
          <li><Link to="/" className="nav-link" style={{ color: '#fff', fontWeight: 'bold' }}>Home</Link></li>
          <li><Link to="/about" className="nav-link" style={{ color: '#fff', fontWeight: 'bold' }}>About</Link></li>
          <li><Link to="/services" className="nav-link" style={{ color: '#fff', fontWeight: 'bold' }}>Services</Link></li>
        </ul>
        <div className="auth-buttons">
          {loggedIn ? (
            <>
              <Button variant="outlined" color="inherit" onClick={handleLogout} className="logout-button">Logout</Button>
            </>
          ) : (
            <>
              <Button variant="outlined" color="inherit" component={Link} to="/login" className="login-button" style={{ marginRight: '10px' }}>Login</Button>
              <Button variant="contained" color="primary" component={Link} to="/signup" className="signup-button" style={{ marginLeft: '10px' }}>Sign Up</Button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
