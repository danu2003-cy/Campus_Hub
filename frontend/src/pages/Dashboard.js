import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axiosConfig';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    api.get('/events').then((res) => setEvents(res.data.slice(0, 3)));
    api.get('/announcements').then((res) => setAnnouncements(res.data.slice(0, 3)));
  }, []);

  return (
    <div className="container">
      <div className="card">
        <h1>Welcome{user ? `, ${user.fullName}` : ''} 👋</h1>
        <p>CampusHub helps you discover clubs, register for events, and stay updated with campus announcements.</p>
      </div>

      <h3>Upcoming Events</h3>
      <div className="grid">
        {events.map((ev) => (
          <div className="card" key={ev.id}>
            <span className="badge">{ev.category || 'General'}</span>
            <h4>{ev.title}</h4>
            <p>{ev.venue} — {new Date(ev.eventDate).toLocaleString()}</p>
          </div>
        ))}
      </div>
      <p><Link to="/events">View all events →</Link></p>

      <h3>Latest Announcements</h3>
      <div className="grid">
        {announcements.map((a) => (
          <div className="card" key={a.id}>
            <h4>{a.title}</h4>
            <p>{a.content.slice(0, 100)}{a.content.length > 100 ? '...' : ''}</p>
          </div>
        ))}
      </div>
      <p><Link to="/announcements">View all announcements →</Link></p>
    </div>
  );
}
