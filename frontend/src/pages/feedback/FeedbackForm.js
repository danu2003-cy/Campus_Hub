import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../api/axiosConfig';
import { useAuth } from '../../context/AuthContext';

export default function FeedbackForm() {
  const { eventId } = useParams();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [rating, setRating] = useState(5);
  const [comments, setComments] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [feedbackList, setFeedbackList] = useState([]);
  const [report, setReport] = useState(null);

  const load = () => {
    api.get(`/events/${eventId}`).then((res) => setEvent(res.data));
    api.get(`/feedback/events/${eventId}`).then((res) => setFeedbackList(res.data));
    api.get(`/feedback/events/${eventId}/report`).then((res) => setReport(res.data));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eventId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await api.post('/feedback', { eventId: Number(eventId), rating: Number(rating), comments });
      setSuccess('Thank you! Your feedback has been submitted.');
      setComments('');
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not submit feedback');
    }
  };

  return (
    <div className="container">
      {event && (
        <div className="card">
          <h2>Feedback for: {event.title}</h2>
          <p>{event.venue} — {new Date(event.eventDate).toLocaleString()}</p>
        </div>
      )}

      {report && (
        <div className="card">
          <h3>Event Analytics</h3>
          <div className="stat-grid">
            <div className="stat-box">
              <h2>{report.totalRegistrations}</h2>
              <p>Registrations</p>
            </div>
            <div className="stat-box">
              <h2>{report.totalAttended}</h2>
              <p>Attended</p>
            </div>
            <div className="stat-box">
              <h2>{report.averageRating ? report.averageRating.toFixed(1) : '–'}</h2>
              <p>Average Rating</p>
            </div>
            <div className="stat-box">
              <h2>{report.totalFeedbackCount}</h2>
              <p>Feedback Submitted</p>
            </div>
          </div>
        </div>
      )}

      {user && (
        <div className="card form-box" style={{ margin: '20px 0' }}>
          <h3>Rate this event</h3>
          {error && <div className="error">{error}</div>}
          {success && <div className="success">{success}</div>}
          <form onSubmit={handleSubmit}>
            <label>Rating (1–5)</label>
            <select value={rating} onChange={(e) => setRating(e.target.value)}>
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>{n} {'⭐'.repeat(n)}</option>
              ))}
            </select>
            <label>Comments</label>
            <textarea rows="3" value={comments} onChange={(e) => setComments(e.target.value)} />
            <button type="submit" className="btn">Submit Feedback</button>
          </form>
        </div>
      )}

      <h3>All Feedback</h3>
      <div className="grid">
        {feedbackList.map((f) => (
          <div className="card" key={f.id}>
            <p><strong>{f.user?.fullName}</strong> — {'⭐'.repeat(f.rating)}</p>
            <p>{f.comments}</p>
          </div>
        ))}
        {feedbackList.length === 0 && <p>No feedback submitted yet.</p>}
      </div>
    </div>
  );
}
