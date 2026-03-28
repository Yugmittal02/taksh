import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, allowedRoles }) {
    const { user, isLoading } = useAuth();

    if (isLoading) {
        return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading Session...</div>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // Redirect to their default dashboard if they try to access wrong role
        if (user.role === 'admin') return <Navigate to="/admin-dashboard" replace />;
        if (user.role === 'teacher') return <Navigate to="/teacher-dashboard" replace />;
        if (user.role === 'student') return <Navigate to="/student-dashboard" replace />;
        if (user.role === 'school') return <Navigate to="/school-dashboard" replace />;
        return <Navigate to="/" replace />;
    }

    return children;
}
