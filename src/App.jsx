import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

import Landing from './pages/Landing';
import Search from './pages/Search';
import TeacherProfile from './pages/TeacherProfile';
import ApplyTeacher from './pages/ApplyTeacher';
import Login from './pages/Login';
import TeacherDashboard from './pages/Dashboards/TeacherDashboard';
import StudentDashboard from './pages/Dashboards/StudentDashboard';
import AdminDashboard from './pages/Dashboards/AdminDashboard';
import SchoolDashboard from './pages/Dashboards/SchoolDashboard';

import TrustAndSafety from './pages/TrustAndSafety';

import AnnouncementBanner from './components/AnnouncementBanner';

/* Pages that use Navbar + Footer */
const PublicLayout = ({ children }) => (
  <>
    <Navbar />
    <main>{children}</main>
    <Footer />
  </>
);

/* Dashboards: no Navbar/Footer — full-screen layout with optional global top banner */
const DashLayout = ({ children }) => (
  <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
    <AnnouncementBanner />
    <div style={{ flex: 1, overflow: 'auto' }}>
      {children}
    </div>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<PublicLayout><Landing /></PublicLayout>} />
        <Route path="/search" element={<PublicLayout><Search /></PublicLayout>} />
        <Route path="/teacher-profile/:id" element={<PublicLayout><TeacherProfile /></PublicLayout>} />
        <Route path="/apply-teacher" element={<PublicLayout><ApplyTeacher /></PublicLayout>} />
        <Route path="/login" element={<Login />} />

        {/* Trust & Safety Page */}
        <Route path="/trust-and-safety" element={<PublicLayout><TrustAndSafety /></PublicLayout>} />

        {/* Dashboards - Protected */}
        <Route path="/teacher-dashboard" element={<ProtectedRoute allowedRoles={['teacher']}><DashLayout><TeacherDashboard /></DashLayout></ProtectedRoute>} />
        <Route path="/student-dashboard" element={<ProtectedRoute allowedRoles={['student']}><DashLayout><StudentDashboard /></DashLayout></ProtectedRoute>} />
        <Route path="/admin-dashboard" element={<ProtectedRoute allowedRoles={['admin']}><DashLayout><AdminDashboard /></DashLayout></ProtectedRoute>} />
        <Route path="/school-dashboard" element={<ProtectedRoute allowedRoles={['school']}><DashLayout><SchoolDashboard /></DashLayout></ProtectedRoute>} />

        {/* 404 fallback */}
        <Route path="*" element={
          <PublicLayout>
            <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', textAlign: 'center', padding: '2rem' }}>
              <h1 style={{ fontSize: '5rem', fontWeight: 800, color: 'var(--border-dark)' }}>404</h1>
              <h2>Page Not Found</h2>
              <p>The page you're looking for doesn't exist.</p>
              <a href="/" className="btn btn-primary">Go Home</a>
            </div>
          </PublicLayout>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default function Root() {
  return (
    <AuthProvider>
      <Toaster 
        position="top-center" 
        toastOptions={{
          style: {
            background: '#fff',
            color: '#333',
            boxShadow: 'var(--shadow-lg)'
          },
          success: {
            iconTheme: {
              primary: 'var(--success)',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: 'var(--error)',
              secondary: '#fff',
            },
          },
        }}
      />
      <App />
    </AuthProvider>
  );
}
