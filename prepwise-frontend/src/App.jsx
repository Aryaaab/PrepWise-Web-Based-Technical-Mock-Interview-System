import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import Dashboard from './pages/Dashboard';
import SubjectSelection from './pages/SubjectSelection';
import Interview from './pages/Interview';
import Result from './pages/Result';
import History from './pages/History';
import PrepHub from './pages/PrepHub';
import CodingPractice from './pages/CodingPractice';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  const token = localStorage.getItem('token');

  return (
    <Router>
      <Routes>
        <Route path="/" element={token ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/subjects" element={<ProtectedRoute><SubjectSelection /></ProtectedRoute>} />
        <Route path="/interview/:subject" element={<ProtectedRoute><Interview /></ProtectedRoute>} />
        <Route path="/result" element={<ProtectedRoute><Result /></ProtectedRoute>} />
        <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>} />
        <Route path="/prep-hub" element={<ProtectedRoute><PrepHub /></ProtectedRoute>} />
        <Route path="/coding" element={<ProtectedRoute><CodingPractice /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}
