import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

import Layout from './layouts/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Reports from './pages/Reports';
import ReportDetail from './pages/ReportDetail';
import Blogs from './pages/Blogs';
import BlogDetail from './pages/BlogDetail';
import BlogEditor from './pages/BlogEditor';
import Professors from './pages/Professors';
import ProfessorProfile from './pages/ProfessorProfile';
import ProfessorDashboard from './pages/ProfessorDashboard';
import StudentDashboard from './pages/StudentDashboard';
import Profile from './pages/Profile';
import UploadReport from './pages/UploadReport';

const ProtectedRoute = ({ children, role }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="flex items-center justify-center h-screen"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-700"></div></div>;
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/dashboard" />;
  return children;
};

const DashboardRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  return user.role === 'professor' ? <Navigate to="/dashboard/professor" /> : <Navigate to="/dashboard/student" />;
};

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="reports" element={<Reports />} />
            <Route path="reports/:id" element={<ReportDetail />} />
            <Route path="blogs" element={<Blogs />} />
            <Route path="blogs/:id" element={<BlogDetail />} />
            <Route path="professors" element={<Professors />} />
            <Route path="professors/:id" element={<ProfessorProfile />} />
            <Route path="dashboard" element={<ProtectedRoute><DashboardRedirect /></ProtectedRoute>} />
            <Route path="dashboard/professor" element={<ProtectedRoute role="professor"><ProfessorDashboard /></ProtectedRoute>} />
            <Route path="dashboard/student" element={<ProtectedRoute role="student"><StudentDashboard /></ProtectedRoute>} />
            <Route path="profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="upload-report" element={<ProtectedRoute role="professor"><UploadReport /></ProtectedRoute>} />
            <Route path="blogs/new" element={<ProtectedRoute><BlogEditor /></ProtectedRoute>} />
            <Route path="blogs/:id/edit" element={<ProtectedRoute><BlogEditor /></ProtectedRoute>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
