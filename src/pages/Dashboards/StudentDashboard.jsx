import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { useAuth } from '../../context/AuthContext';
import { getStudentProfile, getActiveAnnouncements } from '../../services/api';
import { useFetch } from '../../hooks/useFetch';
import { Home, BookOpen, Video, FileText, BarChart2, MessageCircle, ClipboardList, Bell, Flame, ShieldCheck, Camera, GraduationCap, Lock, Loader2, Sparkles, LogOut, X, Menu } from 'lucide-react';
import StarRating from '../../components/StarRating';

const NAV = [
    { key: 'home', Icon: Home, label: 'Home' },
    { key: 'subjects', Icon: BookOpen, label: 'My Subjects' },
    { key: 'library', Icon: Video, label: 'Video Library' },
    { key: 'assignments', Icon: FileText, label: 'Assignments' },
    { key: 'performance', Icon: BarChart2, label: 'Performance' },
    { key: 'doubts', Icon: MessageCircle, label: 'Ask Doubts' },
    { key: 'attendance', Icon: ClipboardList, label: 'Attendance' },
];

const VIDEOS = [
    { id: 1, title: 'Integral Calculus — Part 4', subject: 'Mathematics', teacher: 'Ramesh Kumar', duration: '45 min', progress: 60 },
    { id: 2, title: 'Newton\'s Laws of Motion', subject: 'Physics', teacher: 'Vikram Singh', duration: '38 min', progress: 0 },
    { id: 3, title: 'Organic Chemistry Intro', subject: 'Chemistry', teacher: 'Sunita Rao', duration: '52 min', progress: 100 },
];

const NOTES = [
    { id: 1, title: 'Calculus Formula Sheet', subject: 'Mathematics', teacher: 'Ramesh Kumar', type: 'PDF' },
    { id: 2, title: 'Optics Chapter Notes', subject: 'Physics', teacher: 'Vikram Singh', type: 'PDF' },
    { id: 3, title: 'Periodic Table Reference', subject: 'Chemistry', teacher: 'Sunita Rao', type: 'PDF' },
];

const SCORES = [
    { test: 'Maths Unit Test', score: 92, total: 100, date: '2 days ago', subject: 'Math' },
    { test: 'Physics Quiz', score: 65, total: 100, date: 'Last week', subject: 'Physics' },
    { test: 'Chemistry MCQ', score: 78, total: 100, date: '2 weeks ago', subject: 'Chemistry' },
];

export default function StudentDashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [active, setActive] = useState('home');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [doubtText, setDoubtText] = useState('');
    const [aiChat, setAiChat] = useState([]);
    const [isAskingAI, setIsAskingAI] = useState(false);

    const [announcements, setAnnouncements] = useState([]);
    const [showNotifications, setShowNotifications] = useState(false);

    useEffect(() => {
        getActiveAnnouncements().then(data => {
            const filtered = data.filter(a => ['All', 'Students'].includes(a.targetAudience));
            setAnnouncements(filtered);
        }).catch(() => { });
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const { data: profile, loading } = useFetch(
        () => getStudentProfile(user?.refId || 'student-1'),
        [user?.refId]
    );

    const handleAskAI = async () => {
        if (!doubtText.trim()) return;
        const query = doubtText.trim();
        setDoubtText('');
        setAiChat(prev => [...prev, { role: 'user', text: query }]);
        setIsAskingAI(true);

        try {
            const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
            if (!apiKey) {
                setAiChat(prev => [...prev, { role: 'ai', text: 'Gemini API key is missing. Please add VITE_GEMINI_API_KEY to your .env file to enable the AI Doubt Solver.' }]);
                return;
            }
            const genAI = new GoogleGenerativeAI(apiKey);
            const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

            const prompt = `You are a helpful and excellent teacher for school curriculum boards. Explain the following question step-by-step in an easy to understand way, formatting the output nicely: "${query}"`;

            const result = await model.generateContent(prompt);
            const responseText = result.response.text();

            setAiChat(prev => [...prev, { role: 'ai', text: responseText }]);
        } catch (err) {
            setAiChat(prev => [...prev, { role: 'ai', text: `Sorry, I encountered an error: ${err.message}` }]);
        } finally {
            setIsAskingAI(false);
        }
    };

    const displayName = profile?.studentName || profile?.name || 'Student';
    const initals = profile ? displayName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'ST';
    const displayClass = profile?.class || profile?.cls || 'Class 12';
    const displayTeacher = profile?.coachId ? profile.coachId.name : 'Unassigned';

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
            <aside className={`dash-sidebar ${isMobileMenuOpen ? 'open' : ''}`}>
                <div className="dash-logo" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: 32, height: 32, background: 'var(--primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <GraduationCap size={18} color="#fff" />
                    </div>
                    TAKSH
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '0.875rem', background: 'var(--primary-alpha)', borderRadius: 'var(--r-lg)', marginBottom: '1.5rem' }}>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, var(--secondary), var(--primary))', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, flexShrink: 0, fontSize: '0.875rem' }}>
                        {initals}
                    </div>
                    <div style={{ overflow: 'hidden' }}>
                        <div style={{ fontWeight: 600, fontSize: '0.875rem', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{displayName}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-3)', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{displayClass} · {displayTeacher}</div>
                    </div>
                </div>
                <nav style={{ flex: 1, overflowY: 'auto' }}>
                    {NAV.map(item => (
                        <button key={item.key} onClick={() => { setActive(item.key); setIsMobileMenuOpen(false); }} className={`dash-nav-item ${active === item.key ? 'active' : ''}`}>
                            <item.Icon size={18} />
                            <span className="dash-nav-label">{item.label}</span>
                        </button>
                    ))}
                </nav>
                <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <div className="dash-nav-section" style={{ padding: '0 1rem', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-4)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Options</div>
                    <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0.625rem 1rem', fontSize: '0.875rem', color: 'var(--text-3)', textDecoration: 'none', borderRadius: 'var(--r-md)', transition: 'background 0.2s' }} className="hover:bg-slate-100">
                        ← Back to Platform
                    </Link>
                    <button onClick={handleLogout} className="dash-nav-item" style={{ color: 'var(--error)', background: 'transparent', width: '100%', justifyContent: 'flex-start' }}>
                        <LogOut size={16} /> <span style={{ flex: 1, textAlign: 'left' }}>Log Out</span>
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
                            <h2 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                            {active === 'home' && <>Hello, {displayName.split(' ')[0]}! <span style={{ fontSize: '1.5rem' }}>👋</span></>}
                            {active !== 'home' && NAV.find(n => n.key === active)?.label}
                        </h2>
                        <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-4)' }}>{displayClass} · Coach: {displayTeacher}</p>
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
                        <button className="btn btn-primary btn-sm" onClick={() => setActive('doubts')}><MessageCircle size={15} /> AI Tutor</button>
                        <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'linear-gradient(135deg, var(--secondary), var(--primary))', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.875rem' }}>
                            {initals}
                        </div>
                    </div>
                </div>

                {/* ── HOME ── */}
                {active === 'home' && (
                    <div className="dashboard-grid">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {/* Streak Card */}
                            <div style={{ background: 'linear-gradient(135deg, var(--primary), #6366F1)', borderRadius: 'var(--r-2xl)', padding: '1.5rem 2rem', display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap', boxShadow: 'var(--shadow-md)' }}>
                                <Flame size={48} color="#FCD34D" />
                                <div style={{ flex: 1 }}>
                                    <h3 style={{ color: '#fff', margin: '0 0 4px', fontSize: '1.25rem' }}>12 Day Study Streak! 🔥</h3>
                                    <p style={{ color: 'rgba(255,255,255,0.75)', margin: '0 0 0.75rem', fontSize: '0.9rem' }}>You are 80% towards your weekly study goal. Keep it up!</p>
                                    <div className="progress-track" style={{ background: 'rgba(255,255,255,0.25)', height: 8 }}>
                                        <div className="progress-fill" style={{ width: '80%', background: '#FCD34D' }} />
                                    </div>
                                </div>
                                <div style={{ textAlign: 'center', background: 'rgba(255,255,255,0.15)', padding: '0.75rem 1.25rem', borderRadius: 'var(--r-xl)', backdropFilter: 'blur(8px)' }}>
                                    <div style={{ fontSize: '2rem', fontWeight: 800, color: '#fff', lineHeight: 1 }}>12</div>
                                    <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)' }}>Days in a row</div>
                                </div>
                            </div>

                            {/* Continue Learning */}
                            <div className="card">
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                                    <h3 style={{ margin: 0 }}>Continue Learning</h3>
                                    <button onClick={() => setActive('library')} className="btn btn-ghost btn-sm">View All</button>
                                </div>
                                {VIDEOS.filter(v => v.progress > 0 && v.progress < 100).map(v => (
                                    <div key={v.id} style={{ padding: '1rem', background: 'var(--bg)', borderRadius: 'var(--r-lg)', border: '1px solid var(--border)', marginBottom: '0.75rem', transition: 'transform 0.2s', cursor: 'pointer' }} className="hover:scale-[1.01]">
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                                            <div>
                                                <div style={{ fontWeight: 600 }}>{v.title}</div>
                                                <div style={{ fontSize: '0.8125rem', color: 'var(--text-3)' }}>By {v.teacher} · {v.duration}</div>
                                            </div>
                                            <span className="badge badge-warning">In Progress</span>
                                        </div>
                                        <div className="progress-track">
                                            <div className="progress-fill" style={{ width: `${v.progress}%` }} />
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', fontSize: '0.8125rem' }}>
                                            <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{v.progress}% complete</span>
                                            <button className="btn btn-primary btn-sm">Resume</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {/* Stats */}
                            <div className="stat-grid" style={{ marginBottom: 0 }}>
                                {[
                                    { val: '92%', label: 'Maths Score', color: 'var(--success)', bg: 'var(--success-alpha)' },
                                    { val: '94%', label: 'Attendance', color: 'var(--primary)', bg: 'var(--primary-alpha)' },
                                    { val: '3', label: 'Pending Tests', color: 'var(--warning)', bg: 'var(--warning-alpha)' },
                                    { val: '8', label: 'Notes Available', color: 'var(--secondary)', bg: 'var(--secondary-alpha)' },
                                ].map(item => (
                                    <div key={item.label} className="stat-card" style={{ transition: 'transform 0.2s', cursor: 'pointer' }}>
                                        <div style={{ fontSize: '1.75rem', fontWeight: 800, color: item.color }}>{item.val}</div>
                                        <div style={{ fontSize: '0.875rem', color: 'var(--text-3)', marginTop: '4px' }}>{item.label}</div>
                                    </div>
                                ))}
                            </div>

                            {/* AI Doubt Solver */}
                            <div className="card" style={{ background: 'linear-gradient(135deg, rgba(79,70,229,0.06), rgba(14,165,233,0.06))', border: '1.5px solid var(--primary-alpha2)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.75rem' }}>
                                    <Sparkles size={22} color="var(--primary)" />
                                    <h3 style={{ margin: 0 }}>AI Doubt Solver</h3>
                                </div>
                                <p style={{ marginBottom: '1rem', color: 'var(--text-2)' }}>Stuck on a problem? Click a photo of your question and get a step-by-step solution instantly.</p>
                                <div style={{ display: 'flex', gap: '0.625rem', flexWrap: 'wrap' }}>
                                    <button onClick={() => setActive('doubts')} className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}><Camera size={16} /> Scan</button>
                                    <button onClick={() => setActive('doubts')} className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>Type</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* ── VIDEO LIBRARY ── */}
                {active === 'library' && (
                    <div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
                            {VIDEOS.map(v => (
                                <div key={v.id} className="card" style={{ overflow: 'hidden' }}>
                                    <div style={{ height: 140, background: 'linear-gradient(135deg, var(--primary-alpha), var(--secondary-alpha))', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', borderRadius: 'var(--r-lg)', cursor: 'pointer', position: 'relative' }}>
                                        <div style={{ width: 48, height: 48, background: 'rgba(0,0,0,0.4)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <Video size={22} color="#fff" />
                                        </div>
                                        {v.progress === 100 && <span className="badge badge-success" style={{ position: 'absolute', top: 8, right: 8 }}>✓ Done</span>}
                                        {v.progress > 0 && v.progress < 100 && <span className="badge badge-warning" style={{ position: 'absolute', top: 8, right: 8 }}>{v.progress}%</span>}
                                    </div>
                                    <h4 style={{ marginBottom: '4px', fontSize: '0.9375rem' }}>{v.title}</h4>
                                    <p style={{ margin: '0 0 0.75rem', fontSize: '0.8125rem' }}>By {v.teacher} · {v.duration}</p>
                                    {v.progress > 0 && v.progress < 100 && (
                                        <div className="progress-track" style={{ marginBottom: '0.75rem' }}>
                                            <div className="progress-fill" style={{ width: `${v.progress}%` }} />
                                        </div>
                                    )}
                                    <button className="btn btn-primary btn-block btn-sm">{v.progress === 0 ? 'Start' : v.progress === 100 ? 'Watch Again' : 'Resume'}</button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* ── ASSIGNMENTS ── */}
                {active === 'assignments' && (
                    <div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {/* Protected notes */}
                            <div className="card">
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.25rem' }}>
                                    <ShieldCheck size={20} color="var(--success)" />
                                    <h3 style={{ margin: 0 }}>Protected Study Materials</h3>
                                </div>
                                <p style={{ marginBottom: '1.25rem', fontSize: '0.9rem' }}>Files can only be read inside TAKSH's secure reader. Download and screenshot functionality is disabled.</p>
                                {NOTES.map(n => (
                                    <div key={n.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.875rem 1rem', background: 'var(--bg)', borderRadius: 'var(--r-lg)', marginBottom: '0.625rem', border: '1px solid var(--border)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <div style={{ width: 38, height: 38, background: 'var(--error-alpha)', borderRadius: 'var(--r-md)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <FileText size={18} color="var(--error)" />
                                            </div>
                                            <div>
                                                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{n.title}</div>
                                                <div style={{ fontSize: '0.8rem', color: 'var(--text-3)' }}>By {n.teacher} · {n.type}</div>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <Lock size={14} color="var(--text-4)" />
                                            <button className="btn btn-primary btn-sm">Read</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* ── PERFORMANCE ── */}
                {active === 'performance' && (
                    <div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                            <div className="card">
                                <h3 className="mb-4">Recent Test Scores</h3>
                                {SCORES.map(s => (
                                    <div key={s.test} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.875rem 0', borderBottom: '1px solid var(--border)' }}>
                                        <div>
                                            <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{s.test}</div>
                                            <div style={{ fontSize: '0.8rem', color: 'var(--text-4)' }}>{s.subject} · {s.date}</div>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <div style={{ fontWeight: 800, fontSize: '1.125rem', color: s.score >= 80 ? 'var(--success)' : s.score >= 60 ? 'var(--warning)' : 'var(--error)' }}>{s.score}%</div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--text-4)' }}>{s.score}/{s.total}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="card">
                                <h3 className="mb-4">Subject Averages</h3>
                                {[{ sub: 'Mathematics', avg: 92 }, { sub: 'Physics', avg: 71 }, { sub: 'Chemistry', avg: 78 }].map(item => (
                                    <div key={item.sub} style={{ marginBottom: '1.25rem' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                                            <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.sub}</span>
                                            <span style={{ fontWeight: 700, color: item.avg >= 80 ? 'var(--success)' : 'var(--warning)' }}>{item.avg}%</span>
                                        </div>
                                        <div className="progress-track">
                                            <div className="progress-fill" style={{ width: `${item.avg}%`, background: item.avg >= 80 ? 'var(--success)' : 'var(--warning)' }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* ── DOUBTS ── */}
                {active === 'doubts' && (
                    <div style={{ maxWidth: 800 }}>
                        <div className="card mb-6" style={{ background: 'linear-gradient(135deg, rgba(79,70,229,0.08), rgba(14,165,233,0.05))', border: '1.5px solid var(--primary-alpha2)', textAlign: 'center', padding: '2.5rem 2rem' }}>
                            <Sparkles size={48} color="var(--primary)" style={{ margin: '0 auto 1rem' }} />
                            <h3 style={{ marginBottom: '0.75rem' }}>AI Doubt Solver</h3>
                            <p style={{ marginBottom: '1.5rem', maxWidth: 450, margin: '0 auto 1.5rem' }}>Stuck on a problem? Type your question below and our intelligent AI tutor will provide a detailed, step-by-step explanation instantly.</p>
                        </div>

                        <div className="card">
                            <h3 className="mb-4">Chat with AI</h3>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem', maxHeight: '500px', overflowY: 'auto', paddingRight: '0.5rem' }}>
                                {aiChat.map((msg, i) => (
                                    <div key={i} style={{
                                        alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                                        background: msg.role === 'user' ? 'var(--primary)' : 'var(--bg)',
                                        color: msg.role === 'user' ? '#fff' : 'var(--text-1)',
                                        padding: '1rem 1.25rem',
                                        borderRadius: 'var(--r-xl)',
                                        border: msg.role === 'user' ? 'none' : '1px solid var(--border)',
                                        maxWidth: '85%'
                                    }}>
                                        <div style={{ fontSize: '0.75rem', fontWeight: 700, marginBottom: '6px', opacity: 0.8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                            {msg.role === 'user' ? 'You' : 'TAKSH AI Tutor'}
                                        </div>
                                        <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.6, fontSize: '0.9375rem', fontFamily: msg.role === 'ai' ? 'system-ui, sans-serif' : 'inherit' }}>
                                            {msg.text}
                                        </div>
                                    </div>
                                ))}
                                {aiChat.length === 0 && (
                                    <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-4)' }}>
                                        No questions yet. Start asking!
                                    </div>
                                )}
                                {isAskingAI && (
                                    <div style={{ alignSelf: 'flex-start', background: 'var(--bg)', padding: '0.75rem 1.25rem', borderRadius: 'var(--r-xl)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-3)' }}>
                                        <Loader2 size={16} className="spin text-primary" /> AI is thinking...
                                    </div>
                                )}
                            </div>

                            <div style={{ position: 'relative' }}>
                                <textarea className="input" rows={3} placeholder="e.g. How do I solve integration by parts? Explain with an example..." value={doubtText} onChange={e => setDoubtText(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleAskAI(); } }} style={{ resize: 'vertical', paddingBottom: '3.5rem' }} />
                                <div style={{ position: 'absolute', bottom: '0.75rem', right: '0.75rem', display: 'flex', gap: '0.625rem' }}>
                                    <button className="btn btn-ghost btn-sm" disabled style={{ opacity: 0.5 }}>Ask Teacher</button>
                                    <button className="btn btn-primary btn-sm" disabled={!doubtText.trim() || isAskingAI} onClick={handleAskAI}>
                                        <Sparkles size={14} /> Send
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* ── ATTENDANCE ── */}
                {active === 'attendance' && (
                    <div className="card">
                        <h3 className="mb-2">Your Attendance — March 2026</h3>
                        <p style={{ marginBottom: '1.5rem' }}>Overall attendance: <strong style={{ color: 'var(--success)' }}>94%</strong> — Excellent</p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(44px, 1fr))', gap: '0.5rem' }}>
                            {Array.from({ length: 31 }, (_, i) => {
                                const day = i + 1;
                                const status = day > 20 ? 'future' : day % 7 === 0 ? 'holiday' : day === 13 ? 'absent' : 'present';
                                return (
                                    <div key={day} style={{
                                        aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 'var(--r-md)', fontWeight: 600, fontSize: '0.875rem',
                                        background: status === 'present' ? 'var(--success-alpha)' : status === 'absent' ? 'var(--error-alpha)' : status === 'holiday' ? 'var(--border)' : 'transparent',
                                        color: status === 'present' ? 'var(--success)' : status === 'absent' ? 'var(--error)' : status === 'holiday' ? 'var(--text-4)' : 'var(--text-4)',
                                        border: status === 'future' ? '1px dashed var(--border)' : 'none'
                                    }}>
                                        {day}
                                    </div>
                                );
                            })}
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.25rem', flexWrap: 'wrap', fontSize: '0.8125rem', fontWeight: 600 }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--success)' }}><div style={{ width: 12, height: 12, borderRadius: '3px', background: 'var(--success-alpha)', border: '1px solid var(--success)' }} /> Present</span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--error)' }}><div style={{ width: 12, height: 12, borderRadius: '3px', background: 'var(--error-alpha)', border: '1px solid var(--error)' }} /> Absent</span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-4)' }}><div style={{ width: 12, height: 12, borderRadius: '3px', background: 'var(--border)' }} /> Holiday</span>
                        </div>
                    </div>
                )}

            </main>
        </div>
    );
}
