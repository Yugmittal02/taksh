import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail, AlertCircle, ArrowRight, Home } from 'lucide-react';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        
        try {
            const result = await login(email, password);
            if (result.success) {
                toast.success(`Welcome back, ${result.user.name || 'User'}!`);
                const role = result.user.role;
                if (role === 'admin') navigate('/admin-dashboard');
                else if (role === 'teacher') navigate('/teacher-dashboard');
                else if (role === 'student') navigate('/student-dashboard');
                else if (role === 'school') navigate('/school-dashboard');
                else navigate('/');
            } else {
                setError(result.error);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', padding: '1rem', position: 'relative' }}>
            
            <Link to="/" style={{ position: 'absolute', top: 24, left: 24, display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-3)', textDecoration: 'none', fontWeight: 600 }}>
                <Home size={18} /> Back to TAKSH
            </Link>

            <div className="card animate-fade-up" style={{ width: '100%', maxWidth: 440, padding: '3rem 2rem', boxShadow: 'var(--shadow-xl)' }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{ width: 56, height: 56, background: 'var(--primary-alpha)', color: 'var(--primary)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                        <Lock size={28} />
                    </div>
                    <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Welcome Back</h2>
                    <p style={{ color: 'var(--text-3)', fontSize: '0.9375rem', margin: 0 }}>Log in to access your TAKSH dashboard</p>
                </div>

                {error && (
                    <div className="animate-fade-in" style={{ background: 'var(--error-alpha)', color: 'var(--error)', padding: '0.75rem 1rem', borderRadius: 'var(--r-md)', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.5rem', fontWeight: 500 }}>
                        <AlertCircle size={16} /> {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div>
                        <label className="form-label">Email Address</label>
                        <div style={{ position: 'relative' }}>
                            <Mail size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-4)' }} />
                            <input type="text" required className="input" placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} style={{ paddingLeft: '2.5rem' }} />
                        </div>
                    </div>
                    
                    <div>
                        <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                            Password
                            <a href="#" style={{ color: 'var(--primary)', fontSize: '0.8125rem', textDecoration: 'none', fontWeight: 600 }}>Forgot?</a>
                        </label>
                        <div style={{ position: 'relative' }}>
                            <Lock size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-4)' }} />
                            <input type="password" required className="input" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} style={{ paddingLeft: '2.5rem' }} />
                        </div>
                    </div>

                    <button type="submit" disabled={loading} className="btn btn-primary btn-block" style={{ marginTop: '0.5rem', padding: '0.875rem' }}>
                        {loading ? 'Authenticating...' : <>Sign In <ArrowRight size={18} /></>}
                    </button>
                </form>
                
                <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-3)' }}>
                    Don't have an account? <br/>
                    Teachers can <Link to="/apply-teacher" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>apply here</Link>, Students contact your teacher.
                </div>
            </div>
            
            {/* Demo credentials hint */}
            <div className="animate-fade-in" style={{ position: 'fixed', bottom: 20, right: 20, background: '#fff', padding: '1rem', borderRadius: '8px', boxShadow: 'var(--shadow-lg)', fontSize: '0.8125rem', color: 'var(--text-2)', zIndex: 100, border: '1px solid var(--border)', lineHeight: '1.6' }}>
                <strong style={{ color: 'var(--text-1)' }}>Demo Accounts:</strong><br/>
                Admin: <span style={{ fontFamily: 'monospace', background: 'var(--bg)', padding: '2px 4px', borderRadius: 4 }}>admin@taksh.com</span> / <span style={{ fontFamily: 'monospace', background: 'var(--bg)', padding: '2px 4px', borderRadius: 4 }}>admin123</span><br/>
                Or test with any verified Teacher/Student email!
            </div>
        </div>
    );
}
