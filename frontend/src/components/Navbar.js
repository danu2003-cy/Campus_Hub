import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">CampusHub</Link>
      <div className="links">
        <Link to="/events">Events</Link>
        <Link to="/clubs">Clubs</Link>
        <Link to="/announcements">Announcements</Link>
        {user && <Link to="/my-registrations">My Registrations</Link>}
        {user ? (
          <>
            <span className="badge">{user.fullName} ({user.role})</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
