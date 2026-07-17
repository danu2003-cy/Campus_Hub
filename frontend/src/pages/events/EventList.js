import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axiosConfig';
import { useAuth } from '../../context/AuthContext';

export default function EventList() {
  const [events, setEvents] = useState([]);
  const [category, setCategory] = useState('');
  const { user } = useAuth();

  const loadEvents = () => {
    api.get('/events', { params: category ? { category } : {} }).then((res) => setEvents(res.data));
  };

  useEffect(() => {
    loadEvents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  const handleRegister = async (eventId) => {
    try {
      await api.post(`/registrations/events/${eventId}`);
      alert('Registered successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this event?')) return;
    await api.delete(`/events/${id}`);
    loadEvents();
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Events</h2>
        {user && <Link to="/events/new" className="btn">+ Create Event</Link>}
      </div>

      <input
        placeholder="Filter by category (e.g. Technical, Cultural, Sports)"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{ maxWidth: 400 }}
      />

      <div className="grid">
        {events.map((ev) => (
          <div className="card" key={ev.id}>
            <span className="badge">{ev.category || 'General'}</span>
            <h3>{ev.title}</h3>
            <p>{ev.description}</p>
            <p><strong>Venue:</strong> {ev.venue}</p>
            <p><strong>Date:</strong> {new Date(ev.eventDate).toLocaleString()}</p>
            {ev.capacity && <p><strong>Capacity:</strong> {ev.capacity}</p>}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {user && <button className="btn small" onClick={() => handleRegister(ev.id)}>Register</button>}
              <Link to={`/events/${ev.id}/feedback`} className="btn small secondary">Feedback</Link>
              {user && <Link to={`/events/${ev.id}/edit`} className="btn small secondary">Edit</Link>}
              {user?.role === 'ADMIN' && (
                <button className="btn small danger" onClick={() => handleDelete(ev.id)}>Delete</button>
              )}
            </div>
          </div>
        ))}
        {events.length === 0 && <p>No events found.</p>}
      </div>
    </div>
  );
}
