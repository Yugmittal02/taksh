import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, GraduationCap, Search, BookOpen, Users, Shield } from 'lucide-react';

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const { pathname } = useLocation();

    const isActive = (path) => pathname === path;

    const links = [
        { to: '/search', label: 'Find Teacher' },
        { to: '/#how-it-works', label: 'How it Works', hash: true },
        { to: '/#for-teachers', label: 'For Teachers', hash: true },
    ];

    return (
        <header style={{
            position: 'sticky', top: 0, zIndex: 50,
            background: 'rgba(255,255,255,0.92)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            borderBottom: '1px solid var(--border)',
            boxShadow: 'var(--shadow-xs)',
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '68px' }}>

                {/* Logo */}
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
                    <div style={{ width: 36, height: 36, background: 'var(--primary)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <GraduationCap size={20} color="#fff" />
                    </div>
                    <span style={{ fontSize: '1.375rem', fontWeight: 800, color: 'var(--primary-dark)', letterSpacing: '-0.03em' }}>
                        TAKSH
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                    {links.map(l => (
                        <Link key={l.to} to={l.to} style={{
                            fontWeight: 500, fontSize: '0.9375rem',
                            color: isActive(l.to) ? 'var(--primary)' : 'var(--text-2)',
                            borderBottom: isActive(l.to) ? '2px solid var(--primary)' : '2px solid transparent',
                            paddingBottom: '2px', textDecoration: 'none',
                            transition: 'all 0.15s',
                        }}>{l.label}</Link>
                    ))}
                </nav>

                {/* Desktop Actions */}
                <div className="hide-mobile" style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <Link to="/teacher-dashboard" className="btn btn-ghost btn-sm">
                        Teacher Login
                    </Link>
                    <Link to="/student-dashboard" className="btn btn-primary btn-sm">
                        Student Login
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    onClick={() => setOpen(!open)}
                    className="hide-desktop"
                    style={{ background: 'none', border: '1.5px solid var(--border)', padding: '0.5rem', borderRadius: '10px', cursor: 'pointer', display: 'flex' }}
                >
                    {open ? <X size={20} color="var(--text-1)" /> : <Menu size={20} color="var(--text-1)" />}
                </button>
            </div>

            {/* Mobile Dropdown */}
            {open && (
                <div style={{
                    position: 'absolute', top: '100%', left: 0, right: 0,
                    background: '#fff', borderBottom: '1px solid var(--border)',
                    boxShadow: 'var(--shadow-lg)', padding: '1rem 1.5rem',
                    display: 'flex', flexDirection: 'column', gap: '0.25rem',
                    zIndex: 49,
                }}>
                    {links.map(l => (
                        <Link key={l.to} to={l.to} onClick={() => setOpen(false)}
                            style={{ padding: '0.75rem 0.5rem', fontWeight: 500, color: 'var(--text-2)', borderBottom: '1px solid var(--border)', textDecoration: 'none' }}>
                            {l.label}
                        </Link>
                    ))}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.75rem' }}>
                        <Link to="/teacher-dashboard" onClick={() => setOpen(false)} className="btn btn-ghost">Teacher Login</Link>
                        <Link to="/student-dashboard" onClick={() => setOpen(false)} className="btn btn-primary">Student Login</Link>
                    </div>
                </div>
            )}
        </header>
    );
}
