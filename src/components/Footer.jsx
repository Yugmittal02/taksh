import { Link } from 'react-router-dom';
import { GraduationCap, MapPin, Mail, Phone } from 'lucide-react';

export default function Footer() {
    return (
        <footer style={{ background: '#0F172A', color: '#94A3B8', paddingTop: '4rem', paddingBottom: '2rem' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', paddingBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>

                    {/* Brand */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.25rem' }}>
                            <div style={{ width: 36, height: 36, background: 'var(--primary)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                <GraduationCap size={20} color="#fff" />
                            </div>
                            <span style={{ fontSize: '1.375rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.03em' }}>TAKSH</span>
                        </div>
                        <p style={{ color: '#64748B', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                            A trusted ecosystem for finding, managing, and learning from the best tuition teachers nearby.
                        </p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem' }}>
                                <Mail size={14} /> support@taksh.in
                            </span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem' }}>
                                <Phone size={14} /> +91 98765 43210
                            </span>
                        </div>
                    </div>

                    {/* Platform */}
                    <div>
                        <h4 style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 700, marginBottom: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Platform</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                            {[['Find Teacher', '/search'], ['How it Works', '/'], ['Teacher Onboarding', '/'], ['Self Study', '/']].map(([label, to]) => (
                                <li key={label}><Link to={to} style={{ color: '#64748B', fontSize: '0.9rem', textDecoration: 'none', transition: 'color 0.15s' }}
                                    onMouseEnter={e => e.target.style.color = '#fff'}
                                    onMouseLeave={e => e.target.style.color = '#64748B'}
                                >{label}</Link></li>
                            ))}
                        </ul>
                    </div>

                    {/* Portals */}
                    <div>
                        <h4 style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 700, marginBottom: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Portals</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                            {[['Student/Parent Login', '/student-dashboard'], ['Teacher Login', '/teacher-dashboard'], ['Admin Portal', '/admin-dashboard'], ['School Portal', '/school-dashboard']].map(([label, to]) => (
                                <li key={label}><Link to={to} style={{ color: '#64748B', fontSize: '0.9rem', textDecoration: 'none' }}
                                    onMouseEnter={e => e.target.style.color = '#fff'}
                                    onMouseLeave={e => e.target.style.color = '#64748B'}
                                >{label}</Link></li>
                            ))}
                        </ul>
                    </div>

                    {/* Trust */}
                    <div>
                        <h4 style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 700, marginBottom: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Trust & Safety</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                            {['Privacy Policy', 'Terms of Use', 'Teacher Verification Policy', 'Content Safety Policy'].map(label => (
                                <li key={label}>
                                    <Link
                                        to="/trust-and-safety"
                                        style={{ color: '#64748B', fontSize: '0.9rem', textDecoration: 'none' }}
                                        onMouseEnter={e => e.target.style.color = '#fff'}
                                        onMouseLeave={e => e.target.style.color = '#64748B'}
                                    >
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div style={{ paddingTop: '1.5rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                    <p style={{ color: '#475569', fontSize: '0.875rem' }}>
                        &copy; 2026 TAKSH Education Platform. All rights reserved.
                    </p>
                    <div style={{ display: 'flex', gap: '1.5rem' }}>
                        <span className="badge" style={{ background: 'rgba(16,185,129,0.15)', color: '#10B981', fontSize: '11px' }}>✓ Admin Verified</span>
                        <span className="badge" style={{ background: 'rgba(79,70,229,0.15)', color: 'var(--primary-light)', fontSize: '11px' }}>🔒 Secure Platform</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
