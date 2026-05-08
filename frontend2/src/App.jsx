import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/layout/Navbar';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Client Pages
import FlightList from './pages/client/FlightList';
import FlightDetail from './pages/client/FlightDetail';
import MyBookings from './pages/client/MyBookings';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import ManageFlights from './pages/admin/ManageFlights';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, loading, isAdmin } = useAuth();

  if (loading) return null;

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/" />;
  }

  return children;
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-inter">
          <Navbar />
          <main className="container pb-20 pt-4">
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Client Routes (Protected) */}
              <Route path="/" element={
                <ProtectedRoute>
                  <FlightList />
                </ProtectedRoute>
              } />
              <Route path="/vuelo/:id" element={
                <ProtectedRoute>
                  <FlightDetail />
                </ProtectedRoute>
              } />
              <Route path="/mis-reservas" element={
                <ProtectedRoute>
                  <MyBookings />
                </ProtectedRoute>
              } />

              {/* Admin Routes (Protected) */}
              <Route path="/admin" element={
                <ProtectedRoute adminOnly={true}>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              <Route path="/admin/vuelos" element={
                <ProtectedRoute adminOnly={true}>
                  <ManageFlights />
                </ProtectedRoute>
              } />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;

