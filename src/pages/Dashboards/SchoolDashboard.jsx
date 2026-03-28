import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useFetch } from '../../hooks/useFetch';
import { getSchoolProfile, getActiveAnnouncements } from '../../services/api';
import { Building, Users, BookOpen, BarChart2, MessageCircle, Settings, Bell, ChevronRight, GraduationCap, CheckCircle, Loader2, LogOut, X, Menu } from 'lucide-react';

const NAV = [
    { key: 'overview', Icon: Building, label: 'School Overview' },
    { key: 'teachers', Icon: Users, label: 'Our Teachers' },
    { key: 'students', Icon: GraduationCap, label: 'Our Students' },
    { key: 'performance', Icon: BarChart2, label: 'Performance' },
    { key: 'messages', Icon: MessageCircle, label: 'Messages', badge: 2 },
    { key: 'settings', Icon: Settings, label: 'Settings' },
];

export default function SchoolDashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [active, setActive] = useState('overview');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const [announcements, setAnnouncements] = useState([]);
    const [showNotifications, setShowNotifications] = useState(false);

    useEffect(() => {
        getActiveAnnouncements().then(data => {
            const filtered = data.filter(a => ['All', 'Schools'].includes(a.targetAudience));
            setAnnouncements(filtered);
        }).catch(() => { });
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const { data: schoolData, loading } = useFetch(
        () => getSchoolProfile(user?.refId || 'school-1'),
        [user?.refId]
    );

    const schoolName = schoolData?.profile?.name || 'School Partner';
    const initals = schoolName.split(' ').map(n => n[0]).join('').substring(0, 3).toUpperCase() || 'SCH';
    const stats = schoolData?.stats || { students: 0, teachers: 0, batches: 0, attendance: 0 };

    if (loading) {
        return (
            <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
                <Loader2 size={32} className="spin text-primary" />
            </div>
        );
    }

    return (
        <div className="dash-layout">
            {/* Sidebar */}
            <>
            <div className={`sidebar-overlay ${isMobileMenuOpen ? 'open' : ''}`} onClick={() => setIsMobileMenuOpen(false)} />
            <aside className={`dash-sidebar ${isMobileMenuOpen ? 'open' : ''}`} style={{ background: 'var(--surface)', borderRight: '1px solid var(--border)' }}>
                <div className="dash-logo" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: 32, height: 32, background: 'var(--primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Building size={18} color="#fff" />
                    </div>
                    TAKSH
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '0.875rem', background: 'var(--primary-alpha)', borderRadius: 'var(--r-lg)', marginBottom: '1.5rem' }}>
                    <div style={{ width: 40, height: 40, borderRadius: 'var(--r-md)', background: 'var(--secondary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, flexShrink: 0, fontSize: '0.875rem' }}>
                        {initals}
                    </div>
                    <div>
                        <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{schoolName}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-3)' }}>School Partner</div>
                    </div>
                </div>
                <nav style={{ flex: 1 }}>
                    {NAV.map(item => (
                        <button key={item.key} onClick={() => { setActive(item.key); setIsMobileMenuOpen(false); }} className={`dash-nav-item ${active === item.key ? 'active' : ''}`}>
                            <item.Icon size={18} />
                            <span className="dash-nav-label">{item.label}</span>
                            {item.badge && <span className="badge badge-error">{item.badge}</span>}
                        </button>
                    ))}
                </nav>
                <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', color: 'var(--text-3)', textDecoration: 'none', padding: '0.5rem', borderRadius: 'var(--r-md)', transition: 'background 0.2s' }} className="hover:bg-gray-100">
                        ← Back to Platform
                    </Link>
                    <button onClick={handleLogout} className="dash-nav-item" style={{ color: 'var(--error)', background: 'transparent', width: '100%', justifyContent: 'flex-start' }}>
                        <LogOut size={16} />
                        <span style={{ flex: 1, textAlign: 'left' }}>Log Out</span>
                    </button>
                </div>
            </aside>
            </>

            {/* Main */}
            <main className="dash-main">
                <div className="dash-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <button className="mobile-only btn btn-ghost btn-icon" onClick={() => setIsMobileMenuOpen(true)}>
                            <Menu size={24} />
                        </button>
                        <div>
                            <h2 style={{ margin: 0, fontSize: '1.25rem' }}>{NAV.find(n => n.key === active)?.label}</h2>
                            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-4)' }}>Partner School Dashboard · Est. 1995</p>
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                        <div style={{ position: 'relative' }}>
                            <button onClick={() => setShowNotifications(!showNotifications)} className="btn btn-ghost btn-icon" style={{ position: 'relative' }}>
                                <Bell size={18} />
                                {announcements.length > 0 && <span style={{ position: 'absolute', top: 2, right: 2, width: 8, height: 8, background: 'var(--error)', borderRadius: '50%' }} />}
                            </button>
                            {showNotifications && (
                                <div className="card animate-fade-in" style={{ position: 'absolute', top: '100%', right: 0, width: 320, padding: '1rem', zIndex: 100, marginTop: '0.5rem', boxShadow: 'var(--shadow-xl)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                        <h4 style={{ margin: 0, fontSize: '1rem' }}>Notifications</h4>
                                        <button onClick={() => setShowNotifications(false)} className="btn btn-ghost btn-icon" style={{ width: 24, height: 24 }}><X size={14} /></button>
                                    </div>
                                    {announcements.length === 0 ? (
                                        <div style={{ fontSize: '0.875rem', color: 'var(--text-3)', textAlign: 'center', padding: '1rem 0' }}>No new notifications</div>
                                    ) : (
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: 300, overflowY: 'auto', paddingRight: '4px' }}>
                                            {announcements.map(a => (
                                                <div key={a._id} style={{ fontSize: '0.875rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                                                    <div style={{ fontWeight: 600, color: 'var(--primary)', marginBottom: '4px' }}>{a.title}</div>
                                                    <div style={{ color: 'var(--text-2)', lineHeight: 1.4 }}>{a.message}</div>
                                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-4)', marginTop: '4px' }}>{new Date(a.date).toLocaleDateString()}</div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                        <div style={{ width: 36, height: 36, borderRadius: 'var(--r-md)', background: 'var(--secondary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.875rem' }}>
                            {initals}
                        </div>
                    </div>
                </div>

                {/* ── OVERVIEW ── */}
                {active === 'overview' && (
                    <div className="dashboard-grid">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div className="stat-grid" style={{ marginBottom: 0 }}>
                                {[
                                    { val: stats.students, label: 'Enrolled Students', color: 'var(--primary)', bg: 'var(--primary-alpha)', Icon: GraduationCap },
                                    { val: stats.teachers, label: 'Active Teachers', color: 'var(--success)', bg: 'var(--success-alpha)', Icon: Users },
                                    { val: stats.batches, label: 'Active Batches', color: 'var(--secondary)', bg: 'var(--secondary-alpha)', Icon: BookOpen },
                                    { val: `${stats.attendance}%`, label: 'Avg. Attendance', color: 'var(--warning)', bg: 'var(--warning-alpha)', Icon: CheckCircle },
                                ].map(item => (
                                    <div key={item.label} className="stat-card" style={{ transition: 'transform 0.2s', cursor: 'pointer' }}>
                                        <div className="stat-icon-wrap" style={{ background: item.bg }}><item.Icon size={20} color={item.color} /></div>
                                        <div className="stat-label">{item.label}</div>
                                        <div className="stat-value">{item.val}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div className="card">
                                <h3 className="mb-4">Recent Activities</h3>
                                {[
                                    { time: '10 mins ago', text: 'Mr. Sharma uploaded new Math assignment for Class 10.' },
                                    { time: '1 hour ago', text: '5 new students enrolled in Class 11 Science batch.' },
                                    { time: '3 hours ago', text: 'Weekly performance reports generated for Class 12.' },
                                ].map((act, i) => (
                                    <div key={i} style={{ padding: '1rem 0', borderBottom: '1px solid var(--border)', display: 'flex', gap: '1rem', transition: 'background-color 0.2s', cursor: 'pointer' }} className="hover:bg-slate-50">
                                        <div style={{ color: 'var(--text-4)', fontSize: '0.875rem', whiteSpace: 'nowrap' }}>{act.time}</div>
                                        <div style={{ color: 'var(--text-2)', fontSize: '0.9375rem' }}>{act.text}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Catch-all for other tabs */}
                {active !== 'overview' && (
                    <div className="card text-center" style={{ padding: '4rem 2rem' }}>
                        <Building size={48} color="var(--border-dark)" style={{ margin: '0 auto 1rem' }} />
                        <h3>{NAV.find(n => n.key === active)?.label}</h3>
                        <p>This module is currently being updated for the new academic year.</p>
                    </div>
                )}
            </main>
        </div>
    );
}
