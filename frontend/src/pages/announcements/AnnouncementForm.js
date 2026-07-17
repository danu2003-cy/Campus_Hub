import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axiosConfig';

export default function AnnouncementForm() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [relatedEventId, setRelatedEventId] = useState('');
  const [events, setEvents] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/events').then((res) => setEvents(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/announcements', { title, content, relatedEventId: relatedEventId || null });
      navigate('/announcements');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not post announcement');
    }
  };

  return (
    <div className="form-box card">
      <h2>New Announcement</h2>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <label>Title</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        <label>Content</label>
        <textarea rows="5" value={content} onChange={(e) => setContent(e.target.value)} required />
        <label>Related Event (optional)</label>
        <select value={relatedEventId} onChange={(e) => setRelatedEventId(e.target.value)}>
          <option value="">-- None --</option>
          {events.map((ev) => (
            <option key={ev.id} value={ev.id}>{ev.title}</option>
          ))}
        </select>
        <button type="submit" className="btn">Publish</button>
      </form>
    </div>
  );
}
