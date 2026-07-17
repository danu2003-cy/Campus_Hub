import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';

import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';

import ClubList from './pages/clubs/ClubList';
import ClubForm from './pages/clubs/ClubForm';

import EventList from './pages/events/EventList';
import EventForm from './pages/events/EventForm';

import MyRegistrations from './pages/registrations/MyRegistrations';

import AnnouncementList from './pages/announcements/AnnouncementList';
import AnnouncementForm from './pages/announcements/AnnouncementForm';

import FeedbackForm from './pages/feedback/FeedbackForm';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* Public */}
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Module 2: Club Management */}
          <Route path="/clubs" element={<ClubList />} />
          <Route path="/clubs/new" element={<PrivateRoute><ClubForm /></PrivateRoute>} />
          <Route path="/clubs/:id/edit" element={<PrivateRoute><ClubForm /></PrivateRoute>} />

          {/* Module 3: Event Management */}
          <Route path="/events" element={<EventList />} />
          <Route path="/events/new" element={<PrivateRoute><EventForm /></PrivateRoute>} />
          <Route path="/events/:id/edit" element={<PrivateRoute><EventForm /></PrivateRoute>} />

          {/* Module 4: Registration */}
          <Route path="/my-registrations" element={<PrivateRoute><MyRegistrations /></PrivateRoute>} />

          {/* Module 5: Announcements */}
          <Route path="/announcements" element={<AnnouncementList />} />
          <Route path="/announcements/new" element={<PrivateRoute><AnnouncementForm /></PrivateRoute>} />

          {/* Module 6: Feedback & Reports */}
          <Route path="/events/:eventId/feedback" element={<FeedbackForm />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
