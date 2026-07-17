import React, { useEffect, useState } from 'react';
import api from '../../api/axiosConfig';

export default function MyRegistrations() {
  const [registrations, setRegistrations] = useState([]);

  const load = () => {
    api.get('/registrations/me').then((res) => setRegistrations(res.data));
  };

  useEffect(() => {
    load();
  }, []);

  const handleCancel = async (eventId) => {
    if (!window.confirm('Cancel this registration?')) return;
    await api.delete(`/registrations/events/${eventId}`);
    load();
  };

  return (
    <div className="container">
      <h2>My Registrations</h2>
      <div className="grid">
        {registrations.map((r) => (
          <div className="card" key={r.id}>
            <h3>{r.event.title}</h3>
            <p>{r.event.venue} — {new Date(r.event.eventDate).toLocaleString()}</p>
            <p>
              Status: <span className="badge">{r.status}</span>{' '}
              {r.attended && <span className="badge">Attended</span>}
            </p>
            {r.status === 'REGISTERED' && (
              <button className="btn small danger" onClick={() => handleCancel(r.event.id)}>
                Cancel Registration
              </button>
            )}
          </div>
        ))}
        {registrations.length === 0 && <p>You haven't registered for any events yet.</p>}
      </div>
    </div>
  );
}
