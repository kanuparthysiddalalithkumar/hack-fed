import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ProtectedRoute from './components/ProtectedRoute';

import AdminDashboard from './pages/admin/AdminDashboard';
import ManageItems from './pages/admin/ManageItems';
import ManageRequests from './pages/admin/ManageRequests';
import ManageDrives from './pages/admin/ManageDrives';
import DonorDashboard from './pages/donor/DonorDashboard';
import AddItem from './pages/donor/AddItem';
import MyItems from './pages/donor/MyItems';
import RecipientDashboard from './pages/recipient/RecipientDashboard';
import RequestItem from './pages/recipient/RequestItem';
import MyRequests from './pages/recipient/MyRequests';
import Leaderboard from './pages/Leaderboard';

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-50 font-sans">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/leaderboard" element={<Leaderboard />} />

          {/* Admin Routes */}
          <Route path="/admin" element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          } />
          <Route path="/admin/items" element={
            <ProtectedRoute role="admin">
              <ManageItems />
            </ProtectedRoute>
          } />
          <Route path="/admin/requests" element={
            <ProtectedRoute role="admin">
              <ManageRequests />
            </ProtectedRoute>
          } />
          <Route path="/admin/drives" element={
            <ProtectedRoute role="admin">
              <ManageDrives />
            </ProtectedRoute>
          } />

          {/* Donor Routes */}
          <Route path="/donor" element={
            <ProtectedRoute role="donor">
              <DonorDashboard />
            </ProtectedRoute>
          } />
          <Route path="/donor/add-item" element={
            <ProtectedRoute role="donor">
              <AddItem />
            </ProtectedRoute>
          } />
          <Route path="/donor/my-items" element={
            <ProtectedRoute role="donor">
              <MyItems />
            </ProtectedRoute>
          } />

          {/* Recipient Routes */}
          <Route path="/recipient" element={
            <ProtectedRoute role="recipient">
              <RecipientDashboard />
            </ProtectedRoute>
          } />
          <Route path="/recipient/request-item" element={
            <ProtectedRoute role="recipient">
              <RequestItem />
            </ProtectedRoute>
          } />
          <Route path="/recipient/my-requests" element={
            <ProtectedRoute role="recipient">
              <MyRequests />
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </AuthProvider>
  );
}

export default App;
