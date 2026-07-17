import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api/axiosConfig';

export default function ClubForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit) {
      api.get(`/clubs/${id}`).then((res) => {
        setName(res.data.name);
        setDescription(res.data.description || '');
      });
    }
  }, [id, isEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isEdit) {
        await api.put(`/clubs/${id}`, { name, description });
      } else {
        await api.post('/clubs', { name, description });
      }
      navigate('/clubs');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save club');
    }
  };

  return (
    <div className="form-box card">
      <h2>{isEdit ? 'Edit Club' : 'Create Club'}</h2>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <label>Club Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} required />
        <label>Description</label>
        <textarea rows="4" value={description} onChange={(e) => setDescription(e.target.value)} />
        <button type="submit" className="btn">{isEdit ? 'Update' : 'Create'}</button>
      </form>
    </div>
  );
}
