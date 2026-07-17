import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axiosConfig';
import { useAuth } from '../../context/AuthContext';

export default function ClubList() {
  const [clubs, setClubs] = useState([]);
  const { user } = useAuth();

  const loadClubs = () => {
    api.get('/clubs').then((res) => setClubs(res.data));
  };

  useEffect(() => {
    loadClubs();
  }, []);

  const handleJoin = async (clubId) => {
    try {
      await api.post(`/clubs/${clubId}/members`);
      alert('Joined club successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Could not join club');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this club?')) return;
    await api.delete(`/clubs/${id}`);
    loadClubs();
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Clubs</h2>
        {user && <Link to="/clubs/new" className="btn">+ Create Club</Link>}
      </div>
      <div className="grid">
        {clubs.map((club) => (
          <div className="card" key={club.id}>
            <h3>{club.name}</h3>
            <p>{club.description}</p>
            <div style={{ display: 'flex', gap: 8 }}>
              {user && <button className="btn small" onClick={() => handleJoin(club.id)}>Join</button>}
              {user && <Link to={`/clubs/${club.id}/edit`} className="btn small secondary">Edit</Link>}
              {user?.role === 'ADMIN' && (
                <button className="btn small danger" onClick={() => handleDelete(club.id)}>Delete</button>
              )}
            </div>
          </div>
        ))}
        {clubs.length === 0 && <p>No clubs yet.</p>}
      </div>
    </div>
  );
}
