import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';

// Layouts
import PublicLayout from '../components/layout/PublicLayout.jsx';
import UserLayout from '../components/layout/UserLayout.jsx';
import AdminLayout from '../components/layout/AdminLayout.jsx';

// Public Pages
import LandingPage from '../pages/public/LandingPage.jsx';
import LoginPage from '../pages/public/LoginPage.jsx';
import RegisterPage from '../pages/public/RegisterPage.jsx';
import AdminLoginPage from '../pages/public/AdminLoginPage.jsx';

// User Pages
import UserDashboard from '../pages/user/UserDashboard.jsx';
import MyRequestsPage from '../pages/user/MyRequestsPage.jsx';
import NewRequestPage from '../pages/user/NewRequestPage.jsx';
import ProfilePage from '../pages/user/ProfilePage.jsx';

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard.jsx';
import AdminRequestsPage from '../pages/admin/AdminRequestsPage.jsx';
import AdminUsersPage from '../pages/admin/AdminUsersPage.jsx';
import AdminRequestDetailPage from '../pages/admin/AdminRequestDetailPage.jsx';

function AppRouter() {
  const { user } = useContext(AuthContext);

  // Helper to protect routes
  const ProtectedRoute = ({ children, requiredRole }) => {
    if (!user) return <Navigate to="/login" />;
    if (requiredRole && user.role !== requiredRole) return <Navigate to="/" />;
    return children;
  };

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<PublicLayout><LandingPage /></PublicLayout>} />
        <Route path="/login" element={<PublicLayout><LoginPage /></PublicLayout>} />
        <Route path="/register" element={<PublicLayout><RegisterPage /></PublicLayout>} />
        <Route path="/admin/login" element={<PublicLayout><AdminLoginPage /></PublicLayout>} />

        {/* User Protected Routes */}
        <Route path="/dashboard" element={<ProtectedRoute requiredRole="user"><UserLayout><UserDashboard /></UserLayout></ProtectedRoute>} />
        <Route path="/requests" element={<ProtectedRoute requiredRole="user"><UserLayout><MyRequestsPage /></UserLayout></ProtectedRoute>} />
        <Route path="/requests/new" element={<ProtectedRoute requiredRole="user"><UserLayout><NewRequestPage /></UserLayout></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute requiredRole="user"><UserLayout><ProfilePage /></UserLayout></ProtectedRoute>} />

        {/* Admin Protected Routes */}
        <Route path="/admin" element={<ProtectedRoute requiredRole="admin"><AdminLayout><AdminDashboard /></AdminLayout></ProtectedRoute>} />
        <Route path="/admin/requests" element={<ProtectedRoute requiredRole="admin"><AdminLayout><AdminRequestsPage /></AdminLayout></ProtectedRoute>} />
        <Route path="/admin/requests/:id" element={<ProtectedRoute requiredRole="admin"><AdminLayout><AdminRequestDetailPage /></AdminLayout></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute requiredRole="admin"><AdminLayout><AdminUsersPage /></AdminLayout></ProtectedRoute>} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default AppRouter;