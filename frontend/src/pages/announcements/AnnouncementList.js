import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axiosConfig';
import { useAuth } from '../../context/AuthContext';

export default function AnnouncementList() {
  const [announcements, setAnnouncements] = useState([]);
  const { user } = useAuth();

  const load = () => {
    api.get('/announcements').then((res) => setAnnouncements(res.data));
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this announcement?')) return;
    await api.delete(`/announcements/${id}`);
    load();
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Announcements & News Feed</h2>
        {user && <Link to="/announcements/new" className="btn">+ New Announcement</Link>}
      </div>
      <div className="grid">
        {announcements.map((a) => (
          <div className="card" key={a.id}>
            <h3>{a.title}</h3>
            <p>{a.content}</p>
            <p style={{ fontSize: 12, color: '#777' }}>
              Posted by {a.postedBy?.fullName || 'Admin'} on {new Date(a.postedAt).toLocaleDateString()}
            </p>
            {user?.role === 'ADMIN' && (
              <button className="btn small danger" onClick={() => handleDelete(a.id)}>Delete</button>
            )}
          </div>
        ))}
        {announcements.length === 0 && <p>No announcements yet.</p>}
      </div>
    </div>
  );
}
