import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api/axiosConfig';

export default function EventForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [venue, setVenue] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [capacity, setCapacity] = useState('');
  const [clubId, setClubId] = useState('');
  const [clubs, setClubs] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/clubs').then((res) => setClubs(res.data));
    if (isEdit) {
      api.get(`/events/${id}`).then((res) => {
        const ev = res.data;
        setTitle(ev.title);
        setDescription(ev.description || '');
        setCategory(ev.category || '');
        setVenue(ev.venue || '');
        setEventDate(ev.eventDate ? ev.eventDate.slice(0, 16) : '');
        setCapacity(ev.capacity || '');
        setClubId(ev.club?.id || '');
      });
    }
  }, [id, isEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const payload = {
      title,
      description,
      category,
      venue,
      eventDate,
      capacity: capacity ? Number(capacity) : null,
      clubId: clubId || null,
    };
    try {
      if (isEdit) {
        await api.put(`/events/${id}`, payload);
      } else {
        await api.post('/events', payload);
      }
      navigate('/events');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save event');
    }
  };

  return (
    <div className="form-box card">
      <h2>{isEdit ? 'Edit Event' : 'Create Event'}</h2>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <label>Title</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        <label>Description</label>
        <textarea rows="3" value={description} onChange={(e) => setDescription(e.target.value)} />
        <label>Category</label>
        <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Technical, Cultural, Sports..." />
        <label>Venue</label>
        <input value={venue} onChange={(e) => setVenue(e.target.value)} />
        <label>Date &amp; Time</label>
        <input type="datetime-local" value={eventDate} onChange={(e) => setEventDate(e.target.value)} required />
        <label>Capacity</label>
        <input type="number" value={capacity} onChange={(e) => setCapacity(e.target.value)} />
        <label>Organizing Club (optional)</label>
        <select value={clubId} onChange={(e) => setClubId(e.target.value)}>
          <option value="">-- None --</option>
          {clubs.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <button type="submit" className="btn">{isEdit ? 'Update' : 'Create'}</button>
      </form>
    </div>
  );
}
