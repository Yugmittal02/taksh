import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { getTeacherProfile, getTeacherStudents, enrollTeacherStudent, getAdminEnquiries, updateTeacherProfile, uploadImage, getAttendance, saveAttendance, getActiveAnnouncements } from '../../services/api';
import { StatSkeleton, CardSkeleton } from '../../components/Skeletons';
import { Home, Users, FileText, Video, Brain, ClipboardList, MessageCircle, Settings, Bell, ChevronRight, Plus, Upload, Check, Eye, X, GraduationCap, XCircle, Loader2, User, LogOut, Menu } from 'lucide-react';
import StarRating from '../../components/StarRating';
import TagInput from '../../components/TagInput';

const NAV = [
    { key: 'overview', Icon: Home, label: 'Overview' },
    { key: 'batches', Icon: Users, label: 'My Batches' },
    { key: 'notes', Icon: FileText, label: 'Notes & Homework' },
    { key: 'lessons', Icon: Video, label: 'Video Lessons' },
    { key: 'tests', Icon: Brain, label: 'AI Test Generator' },
    { key: 'attendance', Icon: ClipboardList, label: 'Attendance' },
    { key: 'requests', Icon: MessageCircle, label: 'Parent Requests', badge: 3 },
    { key: 'settings', Icon: Settings, label: 'Settings' },
];

const REQUESTS = [
    { id: 1, parent: 'Mrs. Priya Sharma', cls: 'Class 12 Math', area: 'South Delhi', mode: 'Home Tuition', status: 'new' },
    { id: 2, parent: 'Mr. Arun Verma', cls: 'Class 11 Math', area: 'Dwarka', mode: 'Online', status: 'new' },
    { id: 3, parent: 'Mrs. Kavita Singh', cls: 'JEE Prep Math', area: 'Noida', mode: 'Online', status: 'new' },
];

const LESSONS = [
    { id: 1, title: 'Integral Calculus — Part 4', cls: 'Class 12 Math', duration: '45 min', uploaded: '2 days ago', status: 'live' },
    { id: 2, title: 'Derivatives Introduction', cls: 'Class 12 Math', duration: '30 min', uploaded: '5 days ago', status: 'live' },
    { id: 3, title: 'Differential Equations', cls: 'Class 12 Math', duration: '52 min', uploaded: '1 week ago', status: 'live' },
];

const BATCHES = [
    { name: 'Class 12 Morning Batch', students: 18, time: '7–9 AM', days: 'Mon–Fri', subject: 'Mathematics' },
    { name: 'Class 12 Evening Batch', students: 14, time: '5–7 PM', days: 'Mon–Fri', subject: 'Mathematics' },
    { name: 'JEE Advanced Batch', students: 10, time: '6–8 PM', days: 'Sat–Sun', subject: 'Math + Physics' },
];

export default function TeacherDashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [active, setActive] = useState('overview');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Notifications State
    const [announcements, setAnnouncements] = useState([]);
    const [showNotifications, setShowNotifications] = useState(false);

    // Load announcements on mount
    useEffect(() => {
        getActiveAnnouncements().then(data => {
            // Filter announcements where targetAudience is All or Teachers
            const filtered = data.filter(a => ['All', 'Teachers'].includes(a.targetAudience));
            setAnnouncements(filtered);
        }).catch(() => { });
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };
    const [requests, setRequests] = useState([]);
    const [students, setStudents] = useState([]);
    const [teacherProfile, setTeacherProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [lessonUrl, setLessonUrl] = useState('');
    const [lessonTitle, setLessonTitle] = useState('');

    // Attendance State
    const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
    const [attendanceData, setAttendanceData] = useState({});
    const [isSavingAttendance, setIsSavingAttendance] = useState(false);
    const [isLoadingAttendance, setIsLoadingAttendance] = useState(false);

    const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
    const [studentForm, setStudentForm] = useState({ name: '', email: '', class: '', subject: '' });
    const [generatedStudent, setGeneratedStudent] = useState(null);

    const [editForm, setEditForm] = useState(null);
    const [isSavingProfile, setIsSavingProfile] = useState(false);
    const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
    const [photoPreview, setPhotoPreview] = useState(null);

    useEffect(() => {
        const loadDashboardData = async () => {
            if (!user?.refId) return;
            const tId = user.refId;
            try {
                // 1. Fetch Profile
                const profile = await getTeacherProfile(tId);
                setTeacherProfile(profile);

                // 2. Fetch Enrolled Students
                const myStudents = await getTeacherStudents(tId);
                setStudents(myStudents);

                // 3. Fetch Enquiries (Leads)
                const allEnquiries = await getAdminEnquiries();
                if (profile?.subjects && profile.subjects.length > 0) {
                    const filtered = allEnquiries.filter(enq =>
                        profile.subjects.some(s => enq.subject?.toLowerCase().includes(s.toLowerCase()))
                    );
                    setRequests(filtered.length > 0 ? filtered : allEnquiries.slice(0, 3));
                } else {
                    setRequests(allEnquiries.slice(0, 3));
                }
            } catch (err) {
                console.error("Failed to load dashboard data", err);
                toast.error("Error connecting to database");
            } finally {
                setLoading(false);
            }
        };

        loadDashboardData();
    }, [user, active]);

    useEffect(() => {
        if (teacherProfile && !editForm) {
            setEditForm({
                name: teacherProfile.name || '',
                subjects: Array.isArray(teacherProfile.subjects) ? teacherProfile.subjects : teacherProfile.subjects ? [teacherProfile.subjects] : [],
                classes: Array.isArray(teacherProfile.classes) ? teacherProfile.classes : teacherProfile.classes ? [teacherProfile.classes] : [],
                location: teacherProfile.location || '',
                experience: teacherProfile.experience || '',
                photo: teacherProfile.photo || '',
                bio: teacherProfile.bio || '',
                qualification: teacherProfile.qualification || '',
                teachingStyle: teacherProfile.teachingStyle || '',
                certifications: Array.isArray(teacherProfile.certifications) ? teacherProfile.certifications : teacherProfile.certifications ? [teacherProfile.certifications] : [],
                language: Array.isArray(teacherProfile.language) ? teacherProfile.language : teacherProfile.language ? [teacherProfile.language] : [],
                board: Array.isArray(teacherProfile.board) ? teacherProfile.board : teacherProfile.board ? [teacherProfile.board] : [],
                mode: Array.isArray(teacherProfile.mode) ? teacherProfile.mode : teacherProfile.mode ? [teacherProfile.mode] : [],
                timing: Array.isArray(teacherProfile.timing) ? teacherProfile.timing : teacherProfile.timing ? [teacherProfile.timing] : []
            });
            setPhotoPreview(teacherProfile.photo || null);
        }
    }, [teacherProfile, editForm]);

    const handlePhotoChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setPhotoPreview(URL.createObjectURL(file));
        setIsUploadingPhoto(true);
        try {
            const res = await uploadImage(file);
            setEditForm(prev => ({ ...prev, photo: res.url }));
            toast.success('Photo uploaded safely!');
        } catch (err) {
            toast.error(err.message || 'Failed to upload photo');
        } finally {
            setIsUploadingPhoto(false);
        }
    };

    const handleSaveProfile = async (e) => {
        e.preventDefault();
        setIsSavingProfile(true);
        try {
            const formatted = {
                ...editForm,
                subjects: Array.isArray(editForm.subjects) ? editForm.subjects : [],
                classes: Array.isArray(editForm.classes) ? editForm.classes : [],
                board: Array.isArray(editForm.board) ? editForm.board : [],
                language: Array.isArray(editForm.language) ? editForm.language : [],
                certifications: Array.isArray(editForm.certifications) ? editForm.certifications : [],
                mode: Array.isArray(editForm.mode) ? editForm.mode : [],
                timing: Array.isArray(editForm.timing) ? editForm.timing : []
            };
            const updated = await updateTeacherProfile(user.refId || 'teacher-1', formatted);
            setTeacherProfile(updated);
            toast.success('Profile updated successfully!');
        } catch (err) {
            toast.error('Failed to update profile');
        } finally {
            setIsSavingProfile(false);
        }
    };

    useEffect(() => {
        if (active === 'attendance' && students.length > 0) {
            const fetchAttendance = async () => {
                setIsLoadingAttendance(true);
                try {
                    const data = await getAttendance(user?.refId || 'teacher-1', attendanceDate);
                    const map = {};
                    if (data && data.records && data.records.length > 0) {
                        data.records.forEach(r => { map[r.studentId] = r.present; });
                    } else {
                        students.forEach(s => { map[s._id] = true; });
                    }
                    setAttendanceData(map);
                } catch (err) {
                    console.error(err);
                } finally {
                    setIsLoadingAttendance(false);
                }
            };
            fetchAttendance();
        }
    }, [active, attendanceDate, students, user]);

    const toggleAttendance = (id) => setAttendanceData(prev => ({ ...prev, [id]: !prev[id] }));

    const handleSubmitAttendance = async () => {
        setIsSavingAttendance(true);
        try {
            const records = Object.entries(attendanceData).map(([studentId, present]) => ({ studentId, present }));
            await saveAttendance(user?.refId || 'teacher-1', { date: attendanceDate, records });
            toast.success('Attendance saved for ' + attendanceDate);
        } catch (err) {
            toast.error('Failed to save attendance');
        } finally {
            setIsSavingAttendance(false);
        }
    };

    const handleRequest = (id, action) => {
        setRequests(prev => prev.filter(r => r.id !== id));
        toast.success(`Request ${action === 'accept' ? 'accepted' : 'declined'}`);
    };

    const handleEnrollStudent = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const result = await enrollTeacherStudent(user?.refId || 'teacher-1', studentForm);
            setGeneratedStudent(result);

            // Refresh student list
            const updatedStudents = await getTeacherStudents(user?.refId || 'teacher-1');
            setStudents(updatedStudents);

            toast.success('Student enrolled successfully!');
        } catch (err) {
            toast.error(err.message || "Failed to enroll student");
        } finally {
            setIsSubmitting(false);
        }
    };

    const Sidebar = () => (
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
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, flexShrink: 0 }}>
                    {user?.name ? user.name.charAt(0).toUpperCase() : 'T'}
                </div>
                <div style={{ overflow: 'hidden' }}>
                    <div style={{ fontWeight: 600, fontSize: '0.875rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name || 'My Name'}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-3)' }}>{user?.role === 'teacher' ? 'Instructor' : 'Teacher Dashboard'}</div>
                </div>
            </div>
            <nav style={{ flex: 1, overflowY: 'auto' }}>
                {NAV.map(item => (
                    <button key={item.key} onClick={() => { setActive(item.key); setIsMobileMenuOpen(false); }} className={`dash-nav-item ${active === item.key ? 'active' : ''}`}>
                        <item.Icon size={18} />
                        <span className="dash-nav-label">{item.label}</span>
                        {item.badge && <span style={{ background: 'var(--error)', color: '#fff', borderRadius: 'var(--r-full)', padding: '1px 7px', fontSize: '11px', fontWeight: 700 }}>{item.badge}</span>}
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
    );

    return (
        <div className="dash-layout">
            <Sidebar />
            <main className="dash-main">
                {/* Header */}
                <div className="dash-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <button className="mobile-only btn btn-ghost btn-icon" onClick={() => setIsMobileMenuOpen(true)}>
                            <Menu size={24} />
                        </button>
                        <div>
                            <h2 style={{ margin: 0, fontSize: '1.25rem' }}>
                            {active === 'overview' ? `Welcome, ${user?.name?.split(' ')[0] || 'Teacher'} 👋` :
                                active === 'requests' ? 'Parent Requests' :
                                    active === 'lessons' ? 'Video Lessons' :
                                        active === 'tests' ? 'AI Test Generator' :
                                            active === 'attendance' ? 'Attendance' :
                                                active === 'batches' ? 'My Batches' : NAV.find(n => n.key === active)?.label}
                        </h2>
                        <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-4)' }}>Teacher Dashboard · Last login: Today 9:00 AM</p>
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
                        <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--primary-alpha)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                            {user?.name ? user.name.charAt(0).toUpperCase() : 'T'}
                        </div>
                    </div>
                </div>

                {/* ── OVERVIEW ── */}
                {active === 'overview' && (
                    <div className="dashboard-grid">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div className="stat-grid" style={{ marginBottom: 0 }}>
                                {loading ? (
                                    <>
                                        <StatSkeleton />
                                        <StatSkeleton />
                                        <StatSkeleton />
                                        <StatSkeleton />
                                    </>
                                ) : (
                                    [
                                        { icon: Users, val: students.length, label: 'Enrolled Students', color: 'var(--success)', bg: 'var(--success-alpha)', change: 'Total active' },
                                        { icon: MessageCircle, val: requests.length, label: 'Matching Leads', color: 'var(--error)', bg: 'var(--error-alpha)', change: 'New requirements' },
                                        { icon: Video, val: teacherProfile?.experience || '0', label: 'Years Experience', color: 'var(--secondary)', bg: 'var(--secondary-alpha)', change: 'Verified profile' },
                                        { icon: Eye, val: teacherProfile?.rating || '5.0', label: 'Average Rating', color: 'var(--warning)', bg: 'var(--warning-alpha)', change: 'By parents' },
                                    ].map(item => (
                                        <div key={item.label} className="stat-card" style={{ transition: 'transform 0.2s', cursor: 'pointer', padding: '1.25rem' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                                <div className="stat-label" style={{ margin: 0 }}>{item.label}</div>
                                                <div className="stat-icon-wrap" style={{ background: item.bg, width: 36, height: 36, marginBottom: 0 }}><item.icon size={18} color={item.color} /></div>
                                            </div>
                                            <div className="stat-value" style={{ fontSize: '1.75rem' }}>{item.val}</div>
                                            <div className="stat-change">{item.change}</div>
                                        </div>
                                    ))
                                )}
                            </div>

                            {/* Recent Requests Preview */}
                            {requests.length > 0 && (
                                <div className="card">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                                        <h3 style={{ margin: 0, fontSize: '1.1rem' }}>New Parent Requests</h3>
                                        <button onClick={() => setActive('requests')} className="btn btn-ghost btn-sm">View All <ChevronRight size={14} /></button>
                                    </div>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                        {requests.slice(0, 2).map(r => (
                                            <div key={r.id} style={{ padding: '1rem', background: 'var(--bg)', borderRadius: 'var(--r-lg)', borderLeft: '4px solid var(--primary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', transition: 'background-color 0.2s', cursor: 'pointer' }} className="hover:bg-slate-50">
                                                <div>
                                                    <div style={{ fontWeight: 600, fontSize: '1rem' }}>{r.parent || r.name}</div>
                                                    <div style={{ fontSize: '0.8125rem', color: 'var(--text-3)', marginTop: '2px' }}>{r.cls} · {r.location || r.area} · {r.timing || r.mode}</div>
                                                </div>
                                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                    <button onClick={() => handleRequest(r._id || r.id, 'accept')} className="btn btn-success btn-sm">Accept</button>
                                                    <button onClick={() => handleRequest(r._id || r.id, 'decline')} className="btn btn-ghost btn-sm">Decline</button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {/* AI Insight */}
                            <div className="card" style={{ background: 'linear-gradient(135deg, rgba(79,70,229,0.05), rgba(14,165,233,0.05))', border: '1.5px solid var(--primary-alpha2)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.75rem' }}>
                                    <Brain size={22} color="var(--primary)" />
                                    <h3 style={{ margin: 0, fontSize: '1.1rem' }}>AI Teaching Insight</h3>
                                </div>
                                <p style={{ marginBottom: '1rem', color: 'var(--text-2)', fontSize: '0.9rem', lineHeight: 1.5 }}>Your <strong>Class 12 Evening Batch</strong> shows weaker performance in <strong>Integration by Parts</strong>. Click below to auto-generate a targeted test paper.</p>
                                <button onClick={() => setActive('tests')} className="btn btn-primary btn-block"><Brain size={16} /> Generate Remedial Test</button>
                            </div>

                            {/* Quick Actions */}
                            <div className="card">
                                <h3 className="mb-4" style={{ fontSize: '1.1rem' }}>Quick Actions</h3>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                                    <button onClick={() => setActive('lessons')} className="btn btn-primary" style={{ justifyContent: 'center', padding: '0.625rem' }}><Plus size={16} /> Post Lesson</button>
                                    <button onClick={() => setActive('notes')} className="btn btn-secondary" style={{ justifyContent: 'center', padding: '0.625rem' }}><Upload size={16} /> Upload Notes</button>
                                    <button onClick={() => setActive('attendance')} className="btn btn-ghost" style={{ border: '1.5px solid var(--border)', justifyContent: 'center', padding: '0.625rem' }}><Check size={16} /> Attendance</button>
                                    <button onClick={() => setActive('tests')} className="btn btn-ghost" style={{ border: '1.5px solid var(--border)', justifyContent: 'center', padding: '0.625rem' }}><Brain size={16} /> Auto-Test</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* ── BATCHES ── */}
                {active === 'batches' && (
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ margin: 0 }}>Enrolled Students & Batches</h3>
                            <button onClick={() => { setIsStudentModalOpen(true); setGeneratedStudent(null); setStudentForm({ name: '', email: '', class: '', subject: '' }); }} className="btn btn-primary">+ Enroll Student</button>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
                            {loading ? (
                                <>
                                    <div className="card text-center" style={{ padding: '3rem' }}>
                                        <Loader2 size={32} className="spin text-primary" style={{ margin: '0 auto' }} />
                                    </div>
                                    <div className="card text-center" style={{ padding: '3rem' }}>
                                        <Loader2 size={32} className="spin text-primary" style={{ margin: '0 auto' }} />
                                    </div>
                                </>
                            ) : students.length === 0 ? (
                                <div className="card text-center" style={{ gridColumn: '1 / -1', padding: '3rem' }}>
                                    <Users size={40} color="var(--border-dark)" style={{ margin: '0 auto 1rem' }} />
                                    <p>No students enrolled yet. Use the button above to add your first student.</p>
                                </div>
                            ) : (
                                students.map(s => (
                                    <div key={s._id || s.id} className="card">
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                            <h4 style={{ margin: 0 }}>{s.studentName || s.name}</h4>
                                            <span className="badge badge-success">Active</span>
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-3)' }}>
                                            <span>📚 {s.subject || s.subjects}</span>
                                            <span>🎓 {s.class || s.cls}</span>
                                            <span>📅 Enrolled: {new Date(s.createdAt || s.enrolledDate || Date.now()).toLocaleDateString()}</span>
                                        </div>
                                        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                                            <button className="btn btn-secondary btn-sm" style={{ flex: 1 }}>Profile</button>
                                            <button className="btn btn-ghost btn-sm">Attendance</button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                )}

                {/* ── NOTES ── */}
                {active === 'notes' && (
                    <div className="card">
                        <h3 className="mb-6">Upload Notes & Assignments</h3>
                        <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: 560 }}>
                            <div><label className="form-label">Title</label><input className="input" placeholder="e.g. Calculus Chapter 5 Notes" /></div>
                            <div><label className="form-label">Batch</label>
                                <select className="input" defaultValue=""><option value="" disabled>Select batch</option>{BATCHES.map(b => <option key={b.name}>{b.name}</option>)}</select>
                            </div>
                            <div><label className="form-label">Type</label>
                                <select className="input" defaultValue=""><option value="" disabled>Type</option>{['Notes', 'Homework', 'Assignment', 'Test Paper', 'Sample Paper'].map(t => <option key={t}>{t}</option>)}</select>
                            </div>
                            <div style={{ border: '2px dashed var(--border)', borderRadius: 'var(--r-lg)', padding: '2rem', textAlign: 'center' }}>
                                <Upload size={32} color="var(--text-4)" style={{ margin: '0 auto 0.75rem' }} />
                                <p style={{ margin: 0, color: 'var(--text-3)', fontSize: '0.9rem' }}>Drag & drop or click to upload PDF/Image</p>
                                <p style={{ margin: '0.25rem 0 0', color: 'var(--text-4)', fontSize: '0.8125rem' }}>Files are protected — students can only read inside TAKSH</p>
                            </div>
                            <button type="submit" className="btn btn-primary">Upload & Protect File</button>
                        </form>
                    </div>
                )}

                {/* ── LESSONS ── */}
                {active === 'lessons' && (
                    <div>
                        {/* Upload form */}
                        <div className="card mb-6">
                            <h3 className="mb-4">Add YouTube Lesson</h3>
                            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                                <input className="input" placeholder="Lesson title" value={lessonTitle} onChange={e => setLessonTitle(e.target.value)} style={{ flex: '1 1 200px' }} />
                                <input className="input" placeholder="YouTube video URL" value={lessonUrl} onChange={e => setLessonUrl(e.target.value)} style={{ flex: '2 1 300px' }} />
                                <button className="btn btn-primary">Save Lesson</button>
                            </div>
                        </div>
                        {/* List */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {LESSONS.map(l => (
                                <div key={l.id} className="card" style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                                    <div style={{ width: 80, height: 52, background: 'var(--primary-alpha)', borderRadius: 'var(--r-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        <Video size={22} color="var(--primary)" />
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: 600 }}>{l.title}</div>
                                        <div style={{ fontSize: '0.8125rem', color: 'var(--text-3)' }}>{l.cls} · {l.duration} · {l.uploaded}</div>
                                    </div>
                                    <span className="badge badge-success">{l.status === 'live' ? '● Live' : l.status}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* ── AI TESTS ── */}
                {active === 'tests' && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                        <div className="card card-lg">
                            <Brain size={40} color="var(--primary)" style={{ marginBottom: '1rem' }} />
                            <h3 className="mb-2">Generate AI Test Paper</h3>
                            <p style={{ marginBottom: '1.5rem' }}>Select batch, topic, difficulty, and number of questions. AI creates a ready-to-send test paper instantly.</p>
                            <form style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                                <select className="input" defaultValue=""><option value="" disabled>Select Batch</option>{BATCHES.map(b => <option key={b.name}>{b.name}</option>)}</select>
                                <input className="input" placeholder="Topic (e.g. Integration by Parts)" />
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                                    <select className="input" defaultValue=""><option value="" disabled>Difficulty</option>{['Easy', 'Medium', 'Hard', 'Mixed'].map(d => <option key={d}>{d}</option>)}</select>
                                    <select className="input" defaultValue=""><option value="" disabled>No. of Questions</option>{[5, 10, 15, 20, 25, 30].map(n => <option key={n}>{n} Questions</option>)}</select>
                                </div>
                                <button type="submit" className="btn btn-primary btn-block"><Brain size={16} /> Generate Test Paper</button>
                            </form>
                        </div>
                        <div className="card" style={{ background: 'var(--bg)' }}>
                            <h4 className="mb-4">Recent AI Tests</h4>
                            {[
                                { title: 'Integration Methods — Medium', batch: 'Class 12 Morning', date: '2 days ago' },
                                { title: 'Differentiation Quiz — Easy', batch: 'Class 12 Evening', date: '5 days ago' },
                            ].map(t => (
                                <div key={t.title} style={{ padding: '0.875rem', background: 'var(--surface)', borderRadius: 'var(--r-lg)', marginBottom: '0.75rem', border: '1px solid var(--border)' }}>
                                    <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '4px' }}>{t.title}</div>
                                    <div style={{ fontSize: '0.8125rem', color: 'var(--text-3)' }}>{t.batch} · {t.date}</div>
                                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
                                        <button className="btn btn-primary btn-sm">Send to Batch</button>
                                        <button className="btn btn-ghost btn-sm">Preview</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* ── ATTENDANCE ── */}
                {active === 'attendance' && (
                    <div className="card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                            <h3 style={{ margin: 0 }}>Mark Today's Attendance</h3>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <input type="date" className="input" value={attendanceDate} onChange={e => setAttendanceDate(e.target.value)} style={{ width: 'auto' }} />
                            </div>
                        </div>

                        {isLoadingAttendance ? (
                            <div className="text-center" style={{ padding: '2rem' }}><Loader2 className="spin" size={32} /></div>
                        ) : students.length === 0 ? (
                            <div className="text-center text-muted" style={{ padding: '2rem' }}>No students enrolled in your batches yet.</div>
                        ) : (
                            <>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '0.75rem' }}>
                                    {students.map(student => {
                                        const present = attendanceData[student._id] ?? true;
                                        return (
                                            <div key={student._id} onClick={() => toggleAttendance(student._id)} style={{ padding: '0.875rem', background: present ? 'var(--success-alpha)' : 'var(--error-alpha)', border: `1.5px solid ${present ? 'var(--success)' : 'var(--error)'}`, borderRadius: 'var(--r-lg)', cursor: 'pointer', textAlign: 'center', transition: 'all 0.15s' }}>
                                                <div style={{ fontWeight: 600, fontSize: '0.875rem', color: present ? '#065F46' : '#991B1B' }}>{student.studentName || student.name}</div>
                                                <div style={{ fontSize: '0.75rem', marginTop: '4px', color: present ? 'var(--success)' : 'var(--error)', fontWeight: 700 }}>{present ? '✓ Present' : '✗ Absent'}</div>
                                            </div>
                                        );
                                    })}
                                </div>
                                <button onClick={handleSubmitAttendance} disabled={isSavingAttendance} className="btn btn-primary mt-6">
                                    {isSavingAttendance ? <><Loader2 className="spin" size={16} /> Saving...</> : 'Save Attendance'}
                                </button>
                            </>
                        )}
                    </div>
                )}

                {/* ── REQUESTS ── */}
                {active === 'requests' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {loading ? (
                            <>
                                <CardSkeleton />
                                <CardSkeleton />
                                <CardSkeleton />
                            </>
                        ) : requests.length === 0 ? (
                            <div className="card text-center" style={{ padding: '4rem' }}>
                                <MessageCircle size={48} color="var(--border-dark)" style={{ margin: '0 auto 1rem' }} />
                                <h3>All caught up!</h3><p>No pending parent requests.</p>
                            </div>
                        ) : (
                            requests.map(r => (
                                <div key={r._id || r.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', borderLeft: '3px solid var(--primary)' }}>
                                    <div>
                                        <h4 style={{ margin: '0 0 4px' }}>{r.parent || r.name}</h4>
                                        <p style={{ margin: 0, fontSize: '0.875rem' }}>{r.cls} · {r.location || r.area} · {r.timing || r.mode} · {r.subject}</p>
                                    </div>
                                    <div style={{ display: 'flex', gap: '0.625rem' }}>
                                        <button onClick={() => handleRequest(r._id || r.id, 'accept')} className="btn btn-success btn-sm"><Check size={15} /> Accept</button>
                                        <button onClick={() => handleRequest(r._id || r.id, 'decline')} className="btn btn-ghost btn-sm" style={{ color: 'var(--error)', borderColor: 'var(--error)' }}><X size={15} /> Decline</button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}

                {/* ── SETTINGS / EDIT PROFILE ── */}
                {active === 'settings' && (
                    <div className="card" style={{ maxWidth: 800 }}>
                        <h3 className="mb-6" style={{ margin: '0 0 1.5rem' }}>Edit Public Profile</h3>
                        {!editForm ? (
                            <div className="text-center" style={{ padding: '2rem' }}><Loader2 className="spin" /></div>
                        ) : (
                            <form onSubmit={handleSaveProfile} style={{ display: 'grid', gap: '1.5rem' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '1rem' }}>
                                    <div style={{ width: 100, height: 100, borderRadius: '50%', background: 'var(--primary-alpha)', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px dashed var(--primary)' }}>
                                        {photoPreview ? (
                                            <img src={photoPreview} alt="Upload preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        ) : (
                                            <User size={32} color="var(--primary)" />
                                        )}
                                        {isUploadingPhoto && <div style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700 }}>Uploading...</div>}
                                    </div>
                                    <label style={{ cursor: 'pointer', marginTop: '1rem', color: 'var(--primary)', fontWeight: 600, fontSize: '0.875rem' }}>
                                        + Change Profile Photo
                                        <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handlePhotoChange} disabled={isUploadingPhoto} />
                                    </label>
                                </div>

                                <div>
                                    <label className="form-label">Location (City/Area)</label>
                                    <input className="input" placeholder="e.g. South Delhi" value={editForm.location} onChange={e => setEditForm({ ...editForm, location: e.target.value })} />
                                </div>

                                <div>
                                    <label className="form-label">Years of Experience</label>
                                    <input type="number" className="input" placeholder="e.g. 5" value={editForm.experience} onChange={e => setEditForm({ ...editForm, experience: e.target.value })} />
                                </div>

                                <div>
                                    <TagInput
                                        label="Subjects Taught"
                                        tags={editForm.subjects}
                                        setTags={(tags) => setEditForm({ ...editForm, subjects: tags })}
                                        placeholder="e.g. Mathematics, Physics"
                                    />
                                </div>

                                <div>
                                    <TagInput
                                        label="Classes Taught"
                                        tags={editForm.classes}
                                        setTags={(tags) => setEditForm({ ...editForm, classes: tags })}
                                        placeholder="e.g. Class 11, Class 12, JEE"
                                    />
                                </div>

                                <div>
                                    <label className="form-label">Professional Bio</label>
                                    <textarea className="input" rows="3" placeholder="A brief introduction about yourself..." value={editForm.bio} onChange={e => setEditForm({ ...editForm, bio: e.target.value })}></textarea>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                    <div>
                                        <label className="form-label">Qualification</label>
                                        <input type="text" className="input" placeholder="e.g. M.Sc Mathematics from IIT" value={editForm.qualification} onChange={e => setEditForm({ ...editForm, qualification: e.target.value })} />
                                    </div>
                                    <div>
                                        <TagInput
                                            label="Languages (comma separated)"
                                            tags={editForm.language}
                                            setTags={(tags) => setEditForm({ ...editForm, language: tags })}
                                            placeholder="e.g. English, Hindi"
                                        />
                                    </div>
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                    <div>
                                        <TagInput
                                            label="Board Expertise"
                                            tags={editForm.board}
                                            setTags={(tags) => setEditForm({ ...editForm, board: tags })}
                                            placeholder="e.g. CBSE, ICSE"
                                        />
                                    </div>
                                    <div>
                                        <TagInput
                                            label="Teaching Mode"
                                            tags={editForm.mode}
                                            setTags={(tags) => setEditForm({ ...editForm, mode: tags })}
                                            placeholder="e.g. Online, Home Tuition"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <TagInput
                                        label="Batch Timings / Availability"
                                        tags={editForm.timing}
                                        setTags={(tags) => setEditForm({ ...editForm, timing: tags })}
                                        placeholder="e.g. Mon-Fri 4pm to 6pm, Weekends"
                                    />
                                </div>

                                <div>
                                    <label className="form-label">Teaching Methodology (Optional)</label>
                                    <textarea className="input" rows="2" placeholder="Explain your unique teaching approach..." value={editForm.teachingStyle} onChange={e => setEditForm({ ...editForm, teachingStyle: e.target.value })}></textarea>
                                </div>

                                <div>
                                    <TagInput
                                        label="Certifications"
                                        tags={editForm.certifications}
                                        setTags={(tags) => setEditForm({ ...editForm, certifications: tags })}
                                        placeholder="e.g. CTET, Advanced AWS Certified"
                                    />
                                </div>

                                <div style={{ marginTop: '1rem', textAlign: 'right', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
                                    <button type="submit" disabled={isSavingProfile || isUploadingPhoto} className="btn btn-primary btn-lg" style={{ minWidth: 200 }}>
                                        {isSavingProfile ? <><Loader2 size={18} className="spin" /> Saving...</> : 'Save Profile Changes'}
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                )}
            </main>

            {/* ENROLL STUDENT MODAL */}
            {isStudentModalOpen && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
                    <div className="card animate-fade-in" style={{ width: '100%', maxWidth: 460, maxHeight: '90vh', overflowY: 'auto' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ margin: 0 }}>Enroll New Student</h3>
                            <button onClick={() => setIsStudentModalOpen(false)} className="btn btn-ghost btn-icon"><XCircle size={18} /></button>
                        </div>

                        {!generatedStudent ? (
                            <form onSubmit={handleEnrollStudent} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div><label className="form-label">Student Name</label>
                                    <input required type="text" className="input" placeholder="e.g. Aryan Kapoor" value={studentForm.name} onChange={e => setStudentForm({ ...studentForm, name: e.target.value })} /></div>
                                <div><label className="form-label">Email / Parent Email</label>
                                    <input required type="email" className="input" placeholder="aryan@example.com" value={studentForm.email} onChange={e => setStudentForm({ ...studentForm, email: e.target.value })} /></div>
                                <div><label className="form-label">Class</label>
                                    <input required type="text" className="input" placeholder="e.g. Class 12" value={studentForm.class} onChange={e => setStudentForm({ ...studentForm, class: e.target.value })} /></div>
                                <div><label className="form-label">Subject</label>
                                    <input required type="text" className="input" placeholder="e.g. Mathematics" value={studentForm.subject} onChange={e => setStudentForm({ ...studentForm, subject: e.target.value })} /></div>
                                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                                    <button type="button" onClick={() => setIsStudentModalOpen(false)} className="btn btn-ghost">Cancel</button>
                                    <button type="submit" disabled={isSubmitting} className="btn btn-primary">
                                        {isSubmitting ? <><Loader2 size={16} className="spin" /> Enrolling...</> : 'Generate Credentials'}
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                                <div style={{ width: 64, height: 64, background: 'var(--success-alpha)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                                    <Check size={32} color="var(--success)" />
                                </div>
                                <h3 style={{ marginBottom: '0.5rem' }}>Student Enrolled!</h3>
                                <p style={{ color: 'var(--text-3)', fontSize: '0.9375rem', marginBottom: '1.5rem' }}>Share these temporary credentials with the student so they can log in.</p>

                                <div style={{ background: 'var(--bg)', border: '1px dashed var(--border-dark)', borderRadius: 'var(--r-md)', padding: '1.5rem', textAlign: 'left', marginBottom: '2rem' }}>
                                    <div style={{ marginBottom: '0.75rem' }}><span style={{ color: 'var(--text-4)', fontSize: '0.8125rem', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>Login Email</span><div style={{ fontWeight: 600, fontSize: '1.125rem' }}>{generatedStudent.email}</div></div>
                                    <div><span style={{ color: 'var(--text-4)', fontSize: '0.8125rem', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>Password</span><div style={{ fontWeight: 600, fontSize: '1.125rem' }}>{generatedStudent.password}</div></div>
                                </div>

                                <button onClick={() => setIsStudentModalOpen(false)} className="btn btn-primary btn-block">Done</button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
