import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { getPendingTeachers, approveTeacher, rejectTeacher, getAdminTeachers, addTeacher, updateTeacher, deleteTeacher, getAdminEnquiries, getUmamiLiveStats, createAnnouncement, getAdminAnalytics, getAdminStudents, deleteAdminStudent, updateEnquiryStatus, deleteEnquiry, getActiveAnnouncements, deleteAnnouncement, uploadImage, getAdminSettings, updateAdminSettings } from '../../services/api';
import { useFetch } from '../../hooks/useFetch';
import { TableSkeleton, CardSkeleton, StatSkeleton } from '../../components/Skeletons';
import { Users, ShieldCheck, CheckCircle, XCircle, Eye, Settings, Home, BarChart2, FileText, Bell, GraduationCap, Megaphone, Clock, MapPin, Phone, LogOut, AlertCircle, User, Loader2, Mail, Download, Menu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import TagInput from '../../components/TagInput';

const NAV = [
    { key: 'overview', Icon: Home, label: 'Overview' },
    { key: 'approvals', Icon: ShieldCheck, label: 'Teacher Approvals', badge: 12 },
    { key: 'teachers', Icon: Users, label: 'Manage Teachers' },
    { key: 'students', Icon: Users, label: 'All Students' },
    { key: 'requests', Icon: FileText, label: 'Parent Requests' },
    { key: 'analytics', Icon: BarChart2, label: 'Platform Analytics' },
	{ key: 'announce', Icon: Megaphone, label: 'Announcements' },
	{ key: 'settings', Icon: Settings, label: 'Access Control' }
];

export default function AdminDashboard() {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const [active, setActive] = useState('overview');

    const downloadCSV = () => {
        if (!studentsList.length) return toast.error('No students to export');
        
        const headers = ['Student Name', 'Class / Subject', 'Email', 'Assigned Coach', 'Joined Date'];
        const rows = studentsList.map(s => [
            s.studentName || s.name || '',
            `${s.class || s.cls || ''} - ${s.subject || ''}`,
            s.email || '',
            s.coachId ? s.coachId.name : 'Unassigned',
            new Date(s.dateJoined || s.createdAt).toLocaleDateString()
        ]);
        const csvContent = "data:text/csv;charset=utf-8," 
            + headers.join(',') + '\n'
            + rows.map(r => r.map(cell => `"${cell}"`).join(',')).join('\n');
        
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement('a');
        link.setAttribute('href', encodedUri);
        link.setAttribute('download', 'taksh_students_data.csv');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };
    
    // API Hooks
    const { data: appsData, loading: appsLoading, error: appsError, refetch: refetchApps } = useFetch(getPendingTeachers);
    const { data: teachersData, loading: teachersLoading, error: teachersError, refetch: refetchTeachers } = useFetch(getAdminTeachers);
    const { data: enquiriesData, loading: enqLoading, error: enqError, refetch: refetchEnquiries } = useFetch(getAdminEnquiries);
    const { data: umamiData, loading: umamiLoading, error: umamiError } = useFetch(getUmamiLiveStats);
    const { data: analyticsData, loading: analyticsLoading, error: analyticsError, refetch: refetchAnalytics } = useFetch(getAdminAnalytics);
    const { data: studentsData, loading: studentsLoading, error: studentsError, refetch: refetchStudents } = useFetch(getAdminStudents);
    const { data: announcementsData, loading: annLoading, error: annError, refetch: refetchAnn } = useFetch(getActiveAnnouncements);
    const { data: settingsData, loading: settingsLoading, refetch: refetchSettings } = useFetch(getAdminSettings);

    const apps = appsData || [];
    const teachersList = teachersData || [];
    const enquiries = enquiriesData || [];
    const studentsList = studentsData || [];
    const announcementList = announcementsData || [];
    const umamiStats = umamiData;

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [editingTeacher, setEditingTeacher] = useState(null);
    const [viewingApp, setViewingApp] = useState(null);
    const [formData, setFormData] = useState({ name: '', email: '', password: '', subjects: '', classes: '', location: '', experience: 0, rating: 5.0, verified: true, photo: '' });
    
    // Photo State
    const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
    const [photoPreview, setPhotoPreview] = useState(null);
    
    // Announcement Form State
    const [announceData, setAnnounceData] = useState({ title: '', targetAudience: '', message: '' });
    const [isAnnouncing, setIsAnnouncing] = useState(false);
    const [isSavingTeacher, setIsSavingTeacher] = useState(false);

    const handleAnnounceSubmit = async (e) => {
        e.preventDefault();
        if (!announceData.title || !announceData.targetAudience || !announceData.message) {
            return toast.error('Please fill all fields');
        }
        setIsAnnouncing(true);
        try {
            await createAnnouncement(announceData);
            refetchAnn();
            toast.success('Announcement broadcasted globally!');
            setAnnounceData({ title: '', targetAudience: '', message: '' });
        } catch (err) {
            toast.error(err.message || 'Failed to broadcast');
        } finally {
            setIsAnnouncing(false);
        }
    };

    const handleToggleSetting = async (key, val) => {
        try {
            await updateAdminSettings({ [key]: val });
            refetchSettings();
            toast.success('Setting updated!');
        } catch (err) {
            toast.error('Failed to update setting');
        }
    };

    const handleApprove = async (id) => {
        try {
            await approveTeacher(id);
            refetchApps();
            refetchTeachers();
            toast.success('Application approved!');
        } catch (err) {
            toast.error(err.message || 'Approval failed');
        }
    };

    const handleReject = (id) => {
        toast((t) => (
            <span>
                Reject this application?
                <button 
                    onClick={async () => {
                        toast.dismiss(t.id);
                        try {
                            await rejectTeacher(id);
                            refetchApps();
                            toast.success('Application rejected');
                        } catch(err) {
                            toast.error(err.message || 'Rejection failed');
                        }
                    }}
                    style={{ marginLeft: '10px', background: 'var(--error)', color: '#fff', border: 'none', padding: '4px 8px', borderRadius: '4px', cursor: 'pointer' }}
                >
                    Yes, Reject
                </button>
            </span>
        ));
    };

    const handleOpenModal = (t = null) => {
        if (t) {
            setEditingTeacher(t.id);
            setFormData({
                name: t.name || '',
                email: t.email || '',
                password: t.password || '',
                subjects: Array.isArray(t.subjects) ? t.subjects : t.subjects ? [t.subjects] : [],
                classes: Array.isArray(t.classes) ? t.classes : t.classes ? [t.classes] : [],
                location: t.location || '',
                experience: t.experience || 0,
                rating: t.rating || 5.0,
                verified: t.verified ?? true,
                photo: t.photo || '',
                bio: t.bio || '',
                qualification: t.qualification || '',
                teachingStyle: t.teachingStyle || '',
                certifications: Array.isArray(t.certifications) ? t.certifications : t.certifications ? [t.certifications] : [],
                language: Array.isArray(t.language) ? t.language : t.language ? [t.language] : [],
                board: Array.isArray(t.board) ? t.board : t.board ? [t.board] : [],
                mode: Array.isArray(t.mode) ? t.mode : t.mode ? [t.mode] : [],
                timing: Array.isArray(t.timing) ? t.timing : t.timing ? [t.timing] : []
            });
            setPhotoPreview(t.photo || null);
        } else {
            setEditingTeacher(null);
            setFormData({ 
                name: '', email: '', password: '', subjects: [], classes: [], location: '', experience: 0, rating: 5.0, verified: true, photo: '',
                bio: '', qualification: '', teachingStyle: '', certifications: [], language: [], board: [], mode: [], timing: []
            });
            setPhotoPreview(null);
        }
        setIsModalOpen(true);
    };

    const handlePhotoChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setPhotoPreview(URL.createObjectURL(file));
        setIsUploadingPhoto(true);
        try {
            const res = await uploadImage(file);
            setFormData(prev => ({ ...prev, photo: res.url }));
            toast.success('Photo uploaded safely!');
        } catch (error) {
            toast.error(err.message || 'Failed to upload photo');
        } finally {
            setIsUploadingPhoto(false);
        }
    };

    const handleSaveTeacher = async (e) => {
        e?.preventDefault();
        setIsSavingTeacher(true);
        try {
            const payload = {
                ...formData,
                subjects: Array.isArray(formData.subjects) ? formData.subjects : [],
                classes: Array.isArray(formData.classes) ? formData.classes : [],
                board: Array.isArray(formData.board) ? formData.board : [],
                language: Array.isArray(formData.language) ? formData.language : [],
                certifications: Array.isArray(formData.certifications) ? formData.certifications : [],
                mode: Array.isArray(formData.mode) ? formData.mode : [],
                timing: Array.isArray(formData.timing) ? formData.timing : []
            };
            if (editingTeacher) {
                await updateTeacher(editingTeacher, payload);
                toast.success('Teacher updated successfully!');
            } else {
                await addTeacher(payload);
                toast.success('Teacher added successfully!');
            }
            refetchTeachers();
            setIsModalOpen(false);
        } catch (error) {
            toast.error(err.message || 'Failed to save teacher');
        } finally {
            setIsSavingTeacher(false);
        }
    };

    const handleDeleteTeacher = (id, t) => {
        toast((tt) => (
            <span>
                Delete this teacher?
                <button 
                    onClick={async () => {
                        toast.dismiss(tt.id);
                        try {
                            await deleteTeacher(id);
                            refetchTeachers();
                            toast.success('Teacher profile deleted');
                        } catch (error) {
                            toast.error(err.message || 'Failed to delete');
                        }
                    }}
                    style={{ marginLeft: '10px', background: 'var(--error)', color: '#fff', border: 'none', padding: '4px 8px', borderRadius: '4px', cursor: 'pointer' }}
                >
                    Delete
                </button>
            </span>
        ));
    };

    const handleDeleteStudent = (id) => {
        toast((t) => (
            <span>
                Remove this student?
                <button 
                    onClick={async () => {
                        toast.dismiss(t.id);
                        try {
                            await deleteAdminStudent(id);
                            refetchStudents();
                            toast.success('Student removed from platform');
                        } catch (error) { toast.error(err.message || 'Failed to remove'); }
                    }}
                    style={{ marginLeft:'10px', background:'var(--error)', color:'#fff', border:'none', padding:'4px 8px', borderRadius:'4px', cursor:'pointer' }}
                >Yes</button>
            </span>
        ));
    };

    const handleEnquiryStatus = async (id, status) => {
        try {
            await updateEnquiryStatus(id, status);
            refetchEnquiries();
            toast.success('Status updated');
        } catch (error) { toast.error('Failed to update status'); }
    };

    const handleDeleteEnquiry = (id) => {
        toast((t) => (
            <span>
                Delete this lead?
                <button onClick={async () => { toast.dismiss(t.id); try { await deleteEnquiry(id); refetchEnquiries(); toast.success('Lead deleted'); } catch (err) { toast.error('Failed to delete'); } }} style={{ marginLeft:'10px', background:'var(--error)', color:'#fff', border:'none', padding:'4px 8px', borderRadius:'4px', cursor:'pointer' }}>Delete</button>
            </span>
        ));
    };

    const handleDeleteAnnouncement = async (id) => {
        try {
            await deleteAnnouncement(id);
            refetchAnn();
            toast.success('Announcement deleted');
        } catch (error) { toast.error('Failed to delete'); }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const renderError = (error, retryFn) => (
        <div className="card text-center" style={{ padding: '2rem', border: '1px solid var(--error)' }}>
            <AlertCircle size={40} color="var(--error)" style={{ margin: '0 auto 1rem' }} />
            <h3 style={{ color: 'var(--error)' }}>Error Loading Data</h3>
            <p>{error}</p>
            <button onClick={retryFn} className="btn btn-ghost mt-4">Try Again</button>
        </div>
    );

    return (
        <div className="dash-layout">
            {/* Dark Sidebar */}
            <>
            <div className={`sidebar-overlay ${isMobileMenuOpen ? 'open' : ''}`} onClick={() => setIsMobileMenuOpen(false)} />
            <aside className={`dash-sidebar dash-sidebar-dark ${isMobileMenuOpen ? 'open' : ''}`}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2rem' }}>
                    <div style={{ width: 32, height: 32, background: 'var(--primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <GraduationCap size={18} color="#fff" />
                    </div>
                    <span style={{ fontSize: '1.375rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.03em' }}>TAKSH</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '0.875rem', background: 'rgba(255,255,255,0.08)', borderRadius: 'var(--r-lg)', marginBottom: '1.5rem' }}>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.875rem', flexShrink: 0 }}>SA</div>
                    <div style={{ overflow: 'hidden' }}>
                        <div style={{ fontWeight: 600, fontSize: '0.875rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: '#fff' }}>Super Admin</div>
                        <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)' }}>Main Dashboard</div>
                    </div>
                </div>
                <div style={{ marginBottom: '0.5rem', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#475569', paddingLeft: '1rem' }}>Platform</div>
                <nav style={{ flex: 1 }}>
                    {NAV.map(item => (
                        <button key={item.key} onClick={() => { setActive(item.key); setIsMobileMenuOpen(false); }} className={`dash-nav-item dash-nav-item-dark ${active === item.key ? 'active' : ''}`}>
                            <item.Icon size={16} />
                            <span style={{ flex: 1 }}>{item.label}</span>
                            {item.badge && <span style={{ background: 'var(--error)', color: '#fff', borderRadius: 'var(--r-full)', padding: '1px 7px', fontSize: '11px', fontWeight: 700 }}>{item.badge}</span>}
                        </button>
                    ))}
                </nav>
                {/* Logout button */}
                <button onClick={handleLogout} style={{ margin: '1.5rem 1rem 0 1rem', padding: '0.75rem 1rem', background: 'var(--error)', color: '#fff', border: 'none', borderRadius: 'var(--r-lg)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                    <LogOut size={16} /> Logout
                </button>
            </aside>
            </>

            <main className="dash-main">
                {/* Header */}
                <div className="dash-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <button className="mobile-only btn btn-ghost btn-icon" onClick={() => setIsMobileMenuOpen(true)}>
                            <Menu size={24} />
                        </button>
                        <div>
                            <h2 style={{ margin: 0, fontSize: '1.25rem' }}>
                                {active === 'overview' ? 'Platform Overview' : NAV.find(n => n.key === active)?.label || 'Dashboard'}
                            </h2>
                            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-4)' }}>Super Admin Portal</p>
                        </div>
                    </div>
                </div>

                {/* ── OVERVIEW ── */}
                {active === 'overview' && (
                    <div>
                        <div className="stat-grid">
                            {[
                                { val: teachersLoading ? '...' : teachersList.length, label: 'Active Teachers', color: 'var(--success)', bg: 'var(--success-alpha)', change: '+8 this month', Icon: Users },
                                { val: appsLoading ? '...' : apps.length, label: 'Pending Approvals', color: 'var(--error)', bg: 'var(--error-alpha)', change: apps.length > 0 ? 'Action needed' : 'All caught up', Icon: ShieldCheck },
                                { val: analyticsLoading ? '...' : (analyticsData?.totalStudents?.toLocaleString() || 0), label: 'Total Students', color: 'var(--primary)', bg: 'var(--primary-alpha)', change: 'Live from system', Icon: GraduationCap },
                                { val: analyticsLoading ? '...' : (analyticsData?.partnerSchools?.toLocaleString() || 0), label: 'Partner Schools', color: 'var(--secondary)', bg: 'var(--secondary-alpha)', change: 'Verified schools', Icon: Home },
                            ].map(item => (
                                <div key={item.label} className="stat-card">
                                    <div className="stat-icon-wrap" style={{ background: item.bg }}><item.Icon size={20} color={item.color} /></div>
                                    <div className="stat-label">{item.label}</div>
                                    <div className="stat-value">{item.val}</div>
                                    <div className="stat-change">{item.change}</div>
                                </div>
                            ))}
                        </div>

                        {/* Quick Actions */}
                        <div className="card mb-6">
                            <h3 className="mb-4">Admin Quick Actions</h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                                <button onClick={() => setActive('approvals')} className="btn btn-primary">Review {apps.length} Applications</button>
                                <button onClick={() => setActive('teachers')} className="btn btn-secondary">Manage Teachers</button>
                                <button onClick={() => setActive('announce')} className="btn btn-ghost" style={{ border: '1.5px solid var(--border)' }}>Send Announcement</button>
                            </div>
                        </div>

                        {/* Top teachers */}
                        <div className="card">
                            <h3 className="mb-4">Top Performing Teachers</h3>
                            {teachersError ? renderError(teachersError, refetchTeachers) : teachersLoading ? <TableSkeleton rows={3} columns={5} /> : (
                                <div className="table-wrap" style={{ border: 'none', boxShadow: 'none' }}>
                                    <table>
                                        <thead><tr><th>Teacher</th><th>Subject</th><th>Students</th><th>Rating</th><th>Status</th></tr></thead>
                                        <tbody>
                                            {teachersList.slice(0, 5).map(t => (
                                                <tr key={t.id}>
                                                    <td style={{ fontWeight: 600 }}>{t.name}</td>
                                                    <td style={{ color: 'var(--text-3)', fontSize: '0.875rem' }}>{Array.isArray(t.subjects) ? t.subjects[0] : t.subject}</td>
                                                    <td><strong>{t.students || 0}</strong></td>
                                                    <td><span style={{ fontWeight: 700, color: 'var(--accent)' }}>★ {t.rating}</span></td>
                                                    <td><span className={`badge ${t.verified ? 'badge-success' : 'badge-warning'}`}>{t.verified ? 'Verified' : 'Pending'}</span></td>
                                                </tr>
                                            ))}
                                            {teachersList.length === 0 && <tr><td colSpan="5" className="text-center py-4">No teachers found</td></tr>}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* ── APPROVALS ── */}
                {active === 'approvals' && (
                    <div>
                        {appsError ? renderError(appsError, refetchApps) : appsLoading ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <CardSkeleton /><CardSkeleton />
                            </div>
                        ) : apps.length === 0 ? (
                            <div className="card text-center" style={{ padding: '4rem' }}>
                                <CheckCircle size={48} color="var(--success)" style={{ margin: '0 auto 1rem' }} />
                                <h3>All Caught Up!</h3>
                                <p>No pending teacher applications.</p>
                            </div>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {apps.map(a => (
                                    <div key={a.id} className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', alignItems: 'center', borderLeft: '4px solid var(--primary)' }}>
                                        <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--primary-alpha)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '1rem', flexShrink: 0 }}>
                                            {a.name?.charAt(0) || 'A'}
                                        </div>
                                        <div style={{ flex: 1, minWidth: 200 }}>
                                            <h4 style={{ margin: '0 0 2px' }}>{a.name}</h4>
                                            <p style={{ margin: 0, fontSize: '0.875rem' }}>
                                                {Array.isArray(a.subjects) ? a.subjects.join(', ') : (a.subjects || a.subject)} · {a.location || a.city} · {a.experience || a.exp} yrs experience
                                            </p>
                                            <p style={{ margin: '2px 0 0', fontSize: '0.8125rem', color: 'var(--text-4)' }}>
                                                {a.qualification || a.qual} · Applied {a.dateApplied ? new Date(a.dateApplied).toLocaleDateString() : (a.date ? a.date : 'Recently')}
                                            </p>
                                            <div style={{ marginTop: '0.5rem', display: 'flex', gap: '1rem', fontSize: '0.8125rem', color: 'var(--text-3)' }}>
                                                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Mail size={12} /> {a.email || 'No email provided'}</span>
                                                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Phone size={12} /> {a.phone || 'No phone provided'}</span>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                                            <button className="btn btn-ghost btn-icon btn-sm" style={{ border: '1.5px solid var(--border)' }} onClick={() => setViewingApp(a)}><Eye size={14} /> Review</button>
                                            <button onClick={() => handleApprove(a._id || a.id)} className="btn btn-success btn-sm"><CheckCircle size={14} /> Approve</button>
                                            <button onClick={() => handleReject(a._id || a.id)} className="btn btn-error btn-sm"><XCircle size={14} /> Reject </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* Teacher Application Detail Modal */}
                {viewingApp && (
                    <div className="modal-overlay">
                        <div className="modal-content" style={{ maxWidth: '600px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                <h3 style={{ margin: 0 }}>Application Details: {viewingApp.name}</h3>
                                <button onClick={() => setViewingApp(null)} className="btn btn-ghost btn-icon"><X size={20} /></button>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem 2rem', marginBottom: '1.5rem' }}>
                                <div>
                                    <div className="form-label">Name</div>
                                    <p className="form-value">{viewingApp.name}</p>
                                </div>
                                <div>
                                    <div className="form-label">Email</div>
                                    <p className="form-value">{viewingApp.email || 'N/A'}</p>
                                </div>
                                <div>
                                    <div className="form-label">Phone</div>
                                    <p className="form-value">{viewingApp.phone || 'N/A'}</p>
                                </div>
                                <div>
                                    <div className="form-label">Location</div>
                                    <p className="form-value">{viewingApp.location || viewingApp.city || 'N/A'}</p>
                                </div>
                                <div>
                                    <div className="form-label">Subjects</div>
                                    <p className="form-value">{Array.isArray(viewingApp.subjects) ? viewingApp.subjects.join(', ') : (viewingApp.subjects || viewingApp.subject || 'N/A')}</p>
                                </div>
                                <div>
                                    <div className="form-label">Experience</div>
                                    <p className="form-value">{viewingApp.experience || viewingApp.exp || 0} years</p>
                                </div>
                                <div style={{ gridColumn: '1 / -1' }}>
                                    <div className="form-label">Qualification</div>
                                    <p className="form-value">{viewingApp.qualification || viewingApp.qual || 'N/A'}</p>
                                </div>
                                <div style={{ gridColumn: '1 / -1' }}>
                                    <div className="form-label">Bio / About</div>
                                    <p className="form-value" style={{ whiteSpace: 'pre-wrap' }}>{viewingApp.bio || 'No bio provided.'}</p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                                <button onClick={() => setViewingApp(null)} className="btn btn-ghost">Close</button>
                                <button onClick={() => { handleApprove(viewingApp._id || viewingApp.id); setViewingApp(null); }} className="btn btn-success">Approve</button>
                                <button onClick={() => { handleReject(viewingApp._id || viewingApp.id); setViewingApp(null); }} className="btn btn-error">Reject</button>
                            </div>
                        </div>
                    </div>
                )}

                {/* ── TEACHERS ── */}
                {active === 'teachers' && (
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <h3 style={{ margin: 0 }}>Manage Teachers</h3>
                            <button onClick={() => handleOpenModal()} className="btn btn-primary btn-sm">+ Add Teacher</button>
                        </div>
                        {teachersError ? renderError(teachersError, refetchTeachers) : teachersLoading ? <TableSkeleton rows={5} columns={8} /> : (
                            <div className="table-wrap">
                                <table>
                                    <thead><tr><th>Teacher</th><th>Subject</th><th>City</th><th>Students</th><th>Rating</th><th>Logins</th><th>Status</th><th>Actions</th></tr></thead>
                                    <tbody>
                                        {teachersList.map(t => (
                                            <tr key={t._id || t.id}>
                                                <td><div style={{ fontWeight: 600 }}>{t.name}</div></td>
                                                <td style={{ color: 'var(--text-3)', fontSize: '0.875rem' }}>{Array.isArray(t.subjects) ? t.subjects[0] : (t.subject || t.subjects)}</td>
                                                <td style={{ fontSize: '0.875rem' }}>{t.location || t.city}</td>
                                                <td><strong>{t.students || 0}</strong></td>
                                                <td><span style={{ fontWeight: 700, color: 'var(--accent)' }}>★ {t.rating}</span></td>
                                                <td style={{ color: 'var(--text-3)', fontSize: '0.875rem' }}>{t.logins || 0} / 30 days</td>
                                                <td><span className={`badge ${t.verified ? 'badge-success' : 'badge-warning'}`}>{t.verified ? 'Live' : 'Hidden'}</span></td>
                                                <td>
                                                    <div style={{ display: 'flex', gap: '6px' }}>
                                                        <button onClick={() => handleOpenModal(t)} className="btn btn-primary btn-sm" style={{ padding: '4px 10px' }}>Edit</button>
                                                        <button onClick={() => handleDeleteTeacher(t.id)} className="btn btn-ghost btn-sm" style={{ padding: '4px 10px', color: 'var(--error)' }}>Remove</button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                        {teachersList.length === 0 && <tr><td colSpan="8" className="text-center py-4">No teachers found</td></tr>}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}

                {/* ── ANALYTICS ── */}
                {active === 'analytics' && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                        {/* --- UMAMI LIVE STATS --- */}
                        <div className="card">
                            <div style={{ fontSize: '0.875rem', color: 'var(--text-3)', marginBottom: '0.25rem' }}>Live Visitors (Umami)</div>
                            <div style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '-0.03em' }}>
                                {umamiError ? <span style={{fontSize: '1rem', color: 'var(--error)'}}>Setup required</span> : umamiLoading ? '...' : (umamiStats?.visitors || '0')}
                            </div>
                            <div style={{ fontSize: '0.8125rem', color: 'var(--success)', fontWeight: 600, marginTop: '4px' }}>Live from Umami</div>
                        </div>
                        {[
                            { title: 'Platform Visits', val: analyticsLoading ? '...' : (analyticsData?.platformVisits?.toLocaleString() || 0), change: '+14% this week', color: 'var(--primary)' },
                            { title: 'Search Sessions', val: analyticsLoading ? '...' : (analyticsData?.searchSessions?.toLocaleString() || 0), change: '+22% this week', color: 'var(--secondary)' },
                            { title: 'Teacher Views', val: analyticsLoading ? '...' : (analyticsData?.teacherViews?.toLocaleString() || 0), change: '+18% this month', color: 'var(--success)' },
                            { title: 'Enquiries Sent', val: analyticsLoading ? '...' : (analyticsData?.enquiriesSent?.toLocaleString() || 0), change: '+31% this month', color: 'var(--warning)' },
                        ].map(item => (
                            <div key={item.title} className="card">
                                <div style={{ fontSize: '0.875rem', color: 'var(--text-3)', marginBottom: '0.25rem' }}>{item.title}</div>
                                <div style={{ fontSize: '2.25rem', fontWeight: 800, color: item.color, letterSpacing: '-0.03em' }}>{item.val}</div>
                                <div style={{ fontSize: '0.8125rem', color: 'var(--success)', fontWeight: 600, marginTop: '4px' }}>↑ {item.change}</div>
                            </div>
                        ))}
                        {analyticsError && <div style={{gridColumn: '1 / -1'}}>{renderError(analyticsError, refetchAnalytics)}</div>}
                    </div>
                )}

                {/* ── PARENT REQUESTS ── */}
                {active === 'requests' && (
                    <div>
                        {enqError ? renderError(enqError) : enqLoading ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <CardSkeleton /><CardSkeleton />
                            </div>
                        ) : enquiries.length === 0 ? (
                            <div className="card text-center" style={{ padding: '4rem' }}>
                                <FileText size={48} color="var(--border-dark)" style={{ margin: '0 auto 1rem' }} />
                                <h3>No Parent enquiries yet</h3>
                                <p>Lead generation from landing page will appear here.</p>
                            </div>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {enquiries.map(enq => (
                                    <div key={enq.id} className="card animate-fade-in" style={{ borderLeft: '4px solid var(--secondary)' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                                <div style={{ width: 40, height: 40, background: 'var(--secondary-alpha)', color: 'var(--secondary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                                                    {enq.name?.charAt(0) || 'P'}
                                                </div>
                                                <div>
                                                    <h4 style={{ margin: 0 }}>{enq.name}</h4>
                                                    <div style={{ display: 'flex', gap: '10px', fontSize: '0.8125rem', color: 'var(--text-4)' }}>
                                                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={12} /> {new Date(enq.date).toLocaleString()}</span>
                                                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={12} /> {enq.location || 'Not specified'}</span>
                                                        {enq.teacherId && (
                                                            <span className="badge badge-primary" style={{ fontSize: '0.75rem' }}>
                                                                Requested: {enq.teacherId.name}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            <span className={`badge ${enq.status === 'resolved' ? 'badge-success' : enq.status === 'contacted' ? 'badge-warning' : 'badge-primary'}`} style={{ alignSelf: 'flex-start' }}>{(enq.status || 'new').toUpperCase()}</span>
                                        </div>
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1.5rem', background: 'var(--surface)', padding: '1rem', borderRadius: 'var(--r-lg)', marginBottom: '1rem' }}>
                                            <div>
                                                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-4)', textTransform: 'uppercase' }}>Contact</div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600, color: 'var(--primary)' }}><Phone size={14} /> {enq.mobile || enq.phone}</div>
                                            </div>
                                            <div>
                                                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-4)', textTransform: 'uppercase' }}>Requirement</div>
                                                <div style={{ fontWeight: 600 }}>{enq.cls} · {enq.subject}</div>
                                            </div>
                                            <div>
                                                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-4)', textTransform: 'uppercase' }}>Timing</div>
                                                <div style={{ fontWeight: 600 }}>{enq.timing || 'Flexible'}</div>
                                            </div>
                                        </div>
                                        <p style={{ margin: 0, fontSize: '0.9375rem', color: 'var(--text-2)', background: '#fff', padding: '0.75rem', borderRadius: 'var(--r-md)', border: '1px solid var(--border)' }}>
                                            <strong>Note:</strong> {enq.requirement || enq.notes || 'No specific requirement text.'}
                                        </p>
                                        <div style={{ display: 'flex', gap: '8px', marginTop: '1rem', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                                            <button onClick={() => handleEnquiryStatus(enq._id || enq.id, 'contacted')} className="btn btn-ghost btn-sm">Mark Contacted</button>
                                            <button onClick={() => handleEnquiryStatus(enq._id || enq.id, 'resolved')} className="btn btn-success btn-sm">Mark Resolved</button>
                                            <button onClick={() => handleDeleteEnquiry(enq._id || enq.id)} className="btn btn-ghost btn-sm" style={{ color: 'var(--error)' }}>Delete</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* ── ANNOUNCE ── */}
                {active === 'announce' && (
                    <div style={{ maxWidth: 600 }}>
                        <div className="card">
                            <h3 className="mb-4">Broadcast Platform Announcement</h3>
                            <form onSubmit={handleAnnounceSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div><label className="form-label">Title</label>
                                    <input className="input" placeholder="Announcement title" value={announceData.title} onChange={e => setAnnounceData({...announceData, title: e.target.value})} />
                                </div>
                                <div><label className="form-label">Target Audience</label>
                                    <select className="input" value={announceData.targetAudience} onChange={e => setAnnounceData({...announceData, targetAudience: e.target.value})}>
                                        <option value="" disabled>Select</option>
                                        {['All Users', 'Teachers Only', 'Students Only', 'Parents Only'].map(r => <option key={r}>{r}</option>)}
                                    </select>
                                </div>
                                <div><label className="form-label">Message</label>
                                    <textarea className="input" rows={5} placeholder="Write announcement message..." style={{ resize: 'vertical' }} value={announceData.message} onChange={e => setAnnounceData({...announceData, message: e.target.value})} />
                                </div>
                                <div style={{ display: 'flex', gap: '0.75rem' }}>
                                    <button type="submit" disabled={isAnnouncing} className="btn btn-primary">{isAnnouncing ? 'Broadcasting...' : 'Send Announcement'}</button>
                                </div>
                            </form>
                        </div>
                        
                        <div style={{ marginTop: '2rem' }}>
                            <h3 className="mb-4">Previous Announcements</h3>
                            {annError ? renderError(annError, refetchAnn) : annLoading ? <div style={{display:'flex', flexDirection:'column', gap:'1rem'}}><CardSkeleton /><CardSkeleton /></div> : announcementList.length === 0 ? (
                                <p style={{ color: 'var(--text-4)' }}>No announcements have been broadcasted yet.</p>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    {announcementList.map(a => (
                                        <div key={a._id || a.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderLeft: '4px solid var(--primary)' }}>
                                            <div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                                                    <span className="badge badge-primary">{a.targetAudience}</span>
                                                    <span style={{ fontSize: '0.8125rem', color: 'var(--text-4)' }}>{new Date(a.date).toLocaleString()}</span>
                                                </div>
                                                <h4 style={{ margin: '0 0 4px' }}>{a.title}</h4>
                                                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-3)' }}>{a.message}</p>
                                            </div>
                                            <button onClick={() => handleDeleteAnnouncement(a._id || a.id)} className="btn btn-ghost btn-icon btn-sm" style={{ color: 'var(--error)' }}><XCircle size={14} /></button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* ── STUDENTS ── */}
                {active === 'students' && (
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <h3 style={{ margin: 0 }}>All Enrolled Students</h3>
                            <button onClick={downloadCSV} className="btn btn-secondary btn-sm" style={{ display: 'flex', gap: '6px', alignItems: 'center' }}><Download size={14} /> Export CSV</button>
                        </div>
                        {studentsError ? renderError(studentsError, refetchStudents) : studentsLoading ? <TableSkeleton rows={5} columns={6} /> : (
                            <div className="table-wrap">
                                <table>
                                    <thead><tr><th>Student</th><th>Class & Subject</th><th>Contact</th><th>Assigned Coach</th><th>Joined</th><th>Actions</th></tr></thead>
                                    <tbody>
                                        {studentsList.map(s => (
                                            <tr key={s._id || s.id}>
                                                <td><div style={{ fontWeight: 600 }}>{s.studentName || s.name}</div></td>
                                                <td>{s.class || s.cls} · {s.subject}</td>
                                                <td style={{ fontSize: '0.875rem', color: 'var(--text-3)' }}>{s.email}</td>
                                                <td>
                                                    {s.coachId ? (
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                            <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--primary-alpha)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 700 }}>
                                                                {s.coachId.name.charAt(0).toUpperCase()}
                                                            </div>
                                                            <span style={{ fontWeight: 600, color: 'var(--text-1)' }}>{s.coachId.name}</span>
                                                        </div>
                                                    ) : <span className="badge badge-warning">Unassigned</span>}
                                                </td>
                                                <td style={{ fontSize: '0.875rem', color: 'var(--text-3)' }}>{new Date(s.dateJoined || s.createdAt).toLocaleDateString()}</td>
                                                <td><button onClick={() => handleDeleteStudent(s._id || s.id)} className="btn btn-ghost btn-sm" style={{ color: 'var(--error)', padding: '4px 8px' }}>Remove</button></td>
                                            </tr>
                                        ))}
                                        {studentsList.length === 0 && <tr><td colSpan="6" className="text-center py-4">No students enrolled system-wide</td></tr>}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}

                {/* ── SETTINGS ── */}
                {active === 'settings' && (
                    <div style={{ maxWidth: 600 }}>
                        <div className="card">
                            <h3 className="mb-4">Platform Access Control</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
                                    <div>
                                        <div style={{ fontWeight: 600 }}>Allow new teacher registrations</div>
                                        <div style={{ fontSize: '0.8125rem', color: 'var(--text-4)' }}>If disabled, the teacher application form will be locked.</div>
                                    </div>
                                    <label className="switch" style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', gap: '8px' }}>
                                        <input type="checkbox" checked={settingsData?.allowTeacherRegistration} onChange={(e) => handleToggleSetting('allowTeacherRegistration', e.target.checked)} /> 
                                        {settingsData?.allowTeacherRegistration ? 'Active' : 'Disabled'}
                                    </label>
                                </div>
                                
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
                                    <div>
                                        <div style={{ fontWeight: 600 }}>Maintenance Mode</div>
                                        <div style={{ fontSize: '0.8125rem', color: 'var(--text-4)' }}>Show a maintenance screen for all public visitors.</div>
                                    </div>
                                    <label className="switch" style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', gap: '8px' }}>
                                        <input type="checkbox" checked={settingsData?.maintenanceMode} onChange={(e) => handleToggleSetting('maintenanceMode', e.target.checked)} />
                                        {settingsData?.maintenanceMode ? 'Active' : 'Inactive'}
                                    </label>
                                </div>

                                <div>
                                    <h4 style={{ marginBottom: '1rem' }}>Admin Credentials</h4>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                        <div>
                                            <label className="form-label">Super Admin Email</label>
                                            <input className="input" defaultValue="admin@taksh.com" disabled />
                                        </div>
                                        <div>
                                            <label className="form-label">Update Password</label>
                                            <input type="password" className="input" placeholder="Enter new password" />
                                        </div>
                                        <button className="btn btn-primary" style={{ alignSelf: 'flex-start' }} onClick={() => toast.success('Password update feature requires backend logic update.')}>Update Credentials</button>
                                    </div>
                                </div>
                                
                            </div>
                        </div>
                    </div>
                )}
            </main>

            {/* TEACHER ONDOARDING/EDIT MODAL */}
            {isModalOpen && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
                    <div className="card animate-fade-in" style={{ width: '100%', maxWidth: 500, maxHeight: '90vh', overflowY: 'auto' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ margin: 0 }}>{editingTeacher ? 'Edit Teacher' : 'Add New Teacher'}</h3>
                            <button onClick={() => setIsModalOpen(false)} className="btn btn-ghost btn-icon"><XCircle size={18} /></button>
                        </div>
                        <form onSubmit={handleSaveTeacher} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '0.5rem' }}>
                                <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--primary-alpha)', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px dashed var(--primary)' }}>
                                    {photoPreview ? (
                                        <img src={photoPreview} alt="Upload preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    ) : (
                                        <User size={24} color="var(--primary)" />
                                    )}
                                    {isUploadingPhoto && <div style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700 }}>...</div>}
                                </div>
                                <label style={{ cursor: 'pointer', marginTop: '0.5rem', color: 'var(--primary)', fontWeight: 600, fontSize: '0.8125rem' }}>
                                    + Upload Photo
                                    <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handlePhotoChange} disabled={isUploadingPhoto} />
                                </label>
                            </div>

                            <div>
                                <label className="form-label">Name</label>
                                <input required type="text" className="input" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label className="form-label">Teacher Email</label>
                                    <input required type="email" className="input" placeholder="teacher@taksh.com" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                                </div>
                                <div>
                                    <label className="form-label">Login Password</label>
                                    <input required type="text" className="input" placeholder="Generated password" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} />
                                </div>
                            </div>
                            <div>
                                <TagInput 
                                    label="Subjects Taught" 
                                    required
                                    tags={formData.subjects} 
                                    setTags={(tags) => setFormData({ ...formData, subjects: tags })} 
                                    placeholder="e.g. Mathematics, Physics"
                                />
                            </div>
                            <div>
                                <TagInput 
                                    label="Classes Taught" 
                                    required
                                    tags={formData.classes} 
                                    setTags={(tags) => setFormData({ ...formData, classes: tags })} 
                                    placeholder="e.g. Class 11, Class 12"
                                />
                            </div>
                            <div>
                                <label className="form-label">Location/City</label>
                                <input required type="text" className="input" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label className="form-label">Experience (Years)</label>
                                    <input required type="number" step="0.5" className="input" value={formData.experience} onChange={e => setFormData({ ...formData, experience: e.target.value })} />
                                </div>
                                <div>
                                    <label className="form-label">Rating</label>
                                    <input required type="number" step="0.1" min="0" max="5" className="input" value={formData.rating} onChange={e => setFormData({ ...formData, rating: e.target.value })} />
                                </div>
                            </div>
                            <div>
                                <label className="form-label">Bio / About Me</label>
                                <textarea className="input" rows="3" value={formData.bio} onChange={e => setFormData({ ...formData, bio: e.target.value })} placeholder="A brief introduction about the teacher..." />
                            </div>
                            
                            <div>
                                <label className="form-label">Qualification</label>
                                <input type="text" className="input" value={formData.qualification} onChange={e => setFormData({ ...formData, qualification: e.target.value })} placeholder="e.g. M.Sc Mathematics from IIT" />
                            </div>
                            
                            <div>
                                <TagInput 
                                    label="Languages Spoken" 
                                    tags={formData.language} 
                                    setTags={(tags) => setFormData({ ...formData, language: tags })} 
                                    placeholder="e.g. English, Hindi"
                                />
                            </div>

                            <div>
                                <TagInput 
                                    label="Board Expertise" 
                                    tags={formData.board} 
                                    setTags={(tags) => setFormData({ ...formData, board: tags })} 
                                    placeholder="e.g. CBSE, ICSE"
                                />
                            </div>
                            
                            <div>
                                <TagInput 
                                    label="Teaching Mode" 
                                    tags={formData.mode} 
                                    setTags={(tags) => setFormData({ ...formData, mode: tags })} 
                                    placeholder="e.g. Online, Home Tuition"
                                />
                            </div>
                            
                            <div>
                                <TagInput 
                                    label="Batch Timings & Availability" 
                                    tags={formData.timing} 
                                    setTags={(tags) => setFormData({ ...formData, timing: tags })} 
                                    placeholder="e.g. Mon-Fri 4PM, Weekends Morning"
                                />
                            </div>
                            
                            <div>
                                <label className="form-label">Teaching Methodology (Optional)</label>
                                <textarea className="input" rows="2" value={formData.teachingStyle} onChange={e => setFormData({ ...formData, teachingStyle: e.target.value })} placeholder="Explain the teacher's unique approach..." />
                            </div>
                            
                            <div>
                                <TagInput 
                                    label="Certifications" 
                                    tags={formData.certifications} 
                                    setTags={(tags) => setFormData({ ...formData, certifications: tags })} 
                                    placeholder="e.g. CTET, Advanced AWS"
                                />
                            </div>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', marginTop: '0.5rem' }}>
                                <input type="checkbox" checked={formData.verified} onChange={e => setFormData({ ...formData, verified: e.target.checked })} />
                                Verified Badge
                            </label>
                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                                <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-ghost">Cancel</button>
                                <button type="submit" disabled={isSavingTeacher} className="btn btn-primary">{isSavingTeacher ? 'Saving...' : (editingTeacher ? 'Save Changes' : 'Add Teacher')}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* TEACHER APPLICATION DETAIL MODAL */}
            {viewingApp && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
                    <div className="card animate-fade-up" style={{ width: '100%', maxWidth: 700, maxHeight: '90vh', overflowY: 'auto', padding: '0' }}>
                        <div style={{ padding: '2rem', background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)', color: '#fff', position: 'relative' }}>
                            <button onClick={() => setViewingApp(null)} style={{ position: 'absolute', top: 20, right: 20, background: 'rgba(255,255,255,0.2)', border: 'none', color: '#fff', padding: '8px', borderRadius: '50%', cursor: 'pointer' }}><XCircle size={20} /></button>
                            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                                <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#fff', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 800 }}>
                                    {viewingApp.name?.charAt(0)}
                                </div>
                                <div>
                                    <h2 style={{ margin: 0, color: '#fff' }}>{viewingApp.name}</h2>
                                    <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                                        <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}>{viewingApp.experience} Yrs Experience</span>
                                        <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}>{viewingApp.location}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div style={{ padding: '2rem' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                                <div>
                                    <h5 style={{ color: 'var(--text-4)', textTransform: 'uppercase', fontSize: '0.75rem', marginBottom: '8px' }}>Contact Information</h5>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}><Mail size={16} color="var(--primary)" /> {viewingApp.email}</div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}><Phone size={16} color="var(--primary)" /> {viewingApp.phone || viewingApp.mobile || 'Not provided'}</div>
                                    </div>
                                </div>
                                <div>
                                    <h5 style={{ color: 'var(--text-4)', textTransform: 'uppercase', fontSize: '0.75rem', marginBottom: '8px' }}>Academic Background</h5>
                                    <div style={{ fontWeight: 600 }}>{viewingApp.qualification}</div>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--text-3)' }}>{viewingApp.board?.join(', ')} Boards</div>
                                </div>
                            </div>

                            <div style={{ marginBottom: '2rem' }}>
                                <h5 style={{ color: 'var(--text-4)', textTransform: 'uppercase', fontSize: '0.75rem', marginBottom: '8px' }}>Teacher Bio & Methodology</h5>
                                <p style={{ lineHeight: 1.6, color: 'var(--text-2)', background: 'var(--bg)', padding: '1rem', borderRadius: ' var(--r-md)', border: '1px solid var(--border)' }}>
                                    {viewingApp.bio || 'No bio provided for this applicant.'}
                                </p>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '1rem' }}>
                                <div>
                                    <h5 style={{ color: 'var(--text-4)', textTransform: 'uppercase', fontSize: '0.75rem', marginBottom: '8px' }}>Subjects Taught</h5>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                        {viewingApp.subjects?.map(s => <span key={s} className="badge badge-primary">{s}</span>)}
                                    </div>
                                </div>
                                <div>
                                    <h5 style={{ color: 'var(--text-4)', textTransform: 'uppercase', fontSize: '0.75rem', marginBottom: '8px' }}>Classes Handled</h5>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                        {viewingApp.classes?.map(c => <span key={c} className="badge badge-neutral">{c}</span>)}
                                    </div>
                                </div>
                            </div>

                            <div style={{ marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                                <button onClick={() => setViewingApp(null)} className="btn btn-ghost">Close</button>
                                <button onClick={() => { handleReject(viewingApp._id || viewingApp.id); setViewingApp(null); }} className="btn btn-error">Reject Application</button>
                                <button onClick={() => { handleApprove(viewingApp._id || viewingApp.id); setViewingApp(null); }} className="btn btn-success">Verify & Approve</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
