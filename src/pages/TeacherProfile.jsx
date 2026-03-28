import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { MapPin, Clock, ShieldCheck, Star, Users, BookOpen, MessageCircle, Phone, CheckCircle, ChevronLeft, Monitor, Home, Building, Globe, Award, Loader2 } from 'lucide-react';
import StarRating from '../components/StarRating';
import { getPublicTeacherById, createEnquiry } from '../services/api';
import toast from 'react-hot-toast';

export default function TeacherProfile() {
    const { id } = useParams();
    const [teacher, setTeacher] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [tab, setTab] = useState('overview');
    const [enquiryOpen, setEnquiryOpen] = useState(false);
    const [enquiryData, setEnquiryData] = useState({ name: '', phone: '', cls: '', requirement: '' });

    useEffect(() => {
        setLoading(true);
        setError(null);
        getPublicTeacherById(id)
            .then(data => setTeacher(data))
            .catch(err => setError(err.message))
            .finally(() => setLoading(false));
    }, [id]);

    const handleEnquiry = async (e) => {
        e.preventDefault();
        try {
            await createEnquiry({ 
                ...enquiryData, 
                teacherId: teacher._id || teacher.id,
                subject: (teacher.subjects || [])[0] || 'General', 
                location: teacher.location 
            });
            toast.success('Enquiry sent successfully!');
            setEnquiryOpen(false);
            setEnquiryData({ name: '', phone: '', cls: '', requirement: '' });
        } catch (err) {
            toast.error(err.message || 'Failed to send enquiry');
        }
    };

    if (loading) {
        return (
            <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Loader2 size={40} className="spin" style={{ color: 'var(--primary)', animation: 'spin 1s linear infinite' }} />
                <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
            </div>
        );
    }

    if (error || !teacher) {
        return (
            <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                <h2>Teacher Not Found</h2>
                <p style={{ color: 'var(--text-3)' }}>{error || 'Could not load this teacher profile.'}</p>
                <Link to="/search" className="btn btn-primary">Back to Search</Link>
            </div>
        );
    }

    const name = teacher.name || 'Teacher';
    const initials = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
    const subjects = teacher.subjects || [];
    const classes = teacher.classes || [];
    const experience = teacher.experience || 0;
    const rating = teacher.rating || 0;
    const reviews = teacher.reviews || 0;
    const students = teacher.students || 0;
    const location = teacher.location || '';
    const mode = teacher.mode || [];
    const timing = teacher.timing || [];
    const verified = teacher.verified || false;
    const bio = teacher.bio || '';
    const about = teacher.about || bio || `${name} is a dedicated educator helping students achieve their learning goals.`;
    const qualification = teacher.qualification || '';
    const teachingStyle = teacher.teachingStyle || '';
    const certifications = teacher.certifications || [];
    const language = teacher.language || [];
    const board = teacher.board || [];
    const reviewsList = teacher.reviewsList || [];

    const modeIcon = { 'Home Tuition': Home, 'Online': Monitor, 'Institute': Building };

    return (
        <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
            <Helmet>
                <title>{name} | TAKSH Teacher</title>
                <meta name="description" content={bio || about || `Learn ${subjects?.[0] || 'from an expert'} with ${name} on TAKSH.`} />
                <meta property="og:title" content={`${name} - TAKSH Expert Teacher`} />
                <meta property="og:description" content={bio || about || `Experience top-tier learning with ${name}. Book a demo now!`} />
                <meta property="og:image" content={teacher.photo || 'https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1200&auto=format&fit=crop'} />
                <meta property="og:type" content="profile" />
                <meta name="twitter:card" content="summary_large_image" />
            </Helmet>

            {/* Back */}
            <div style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)', padding: '0.75rem 0' }}>
                <div className="container">
                    <Link to="/search" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.875rem', color: 'var(--text-3)', textDecoration: 'none', fontWeight: 500 }}>
                        <ChevronLeft size={16} /> Back to Search
                    </Link>
                </div>
            </div>

            {/* Profile Hero */}
            <div style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1E1B4B 100%)', padding: '3rem 0 4rem' }}>
                <div className="container">
                    <div className="profile-hero-wrap">
                        {/* Avatar */}
                        <div style={{ width: 120, height: 120, borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: 800, color: '#fff', flexShrink: 0, border: '4px solid rgba(255,255,255,0.2)', boxShadow: '0 8px 32px rgba(79,70,229,0.4)', overflow: 'hidden' }}>
                            {teacher.photo ? <img src={teacher.photo} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : initials}
                        </div>

                        {/* Info */}
                        <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                                <h1 style={{ color: '#fff', margin: 0, fontSize: '1.875rem' }}>{name}</h1>
                                {verified && <span className="badge badge-success"><ShieldCheck size={12} /> Verified</span>}
                            </div>
                            {qualification && <p style={{ color: 'rgba(255,255,255,0.7)', margin: '0 0 1rem', fontSize: '1rem' }}>{qualification}</p>}

                            {/* Quick stats */}
                            <div className="profile-hero-stats">
                                {[
                                    { icon: Star, val: `${rating} Rating`, sub: `${reviews} reviews` },
                                    { icon: Users, val: `${students}+ Students`, sub: 'taught' },
                                    { icon: BookOpen, val: `${experience} Yrs`, sub: 'experience' },
                                    ...(location ? [{ icon: MapPin, val: location, sub: 'location' }] : []),
                                ].map(item => (
                                    <div key={item.val} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <item.icon size={16} color="var(--primary-light)" />
                                        <div>
                                            <div style={{ color: '#fff', fontWeight: 700, fontSize: '1rem', lineHeight: 1.2 }}>{item.val}</div>
                                            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem' }}>{item.sub}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Hero CTA (desktop) */}
                        <div className="hide-mobile" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', minWidth: 220 }}>
                            <button onClick={() => setEnquiryOpen(true)} className="btn btn-white btn-lg" style={{ width: '100%' }}>
                                Send Enquiry
                            </button>
                            <a href="https://wa.me/919876543210" target="_blank" rel="noopener" className="btn btn-lg" style={{ background: '#25D366', color: '#fff', border: 'none', width: '100%' }}>
                                <MessageCircle size={18} /> WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Area */}
            <div className="container" style={{ padding: '2rem var(--s6)', display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
                <style>{`@media(min-width:1024px){ .profile-layout { grid-template-columns: 1fr 320px !important; } }`}</style>

                <div className="profile-layout" style={{ display: 'grid', gap: '2rem' }}>
                    {/* Main Content */}
                    <div style={{ minWidth: 0 }}>
                        {/* Tabs */}
                        <div className="tabs">
                            {[['overview', 'Overview'], ...(reviewsList.length > 0 ? [['reviews', 'Reviews']] : []), ...(subjects.length > 0 ? [['subjects', 'Subjects & Classes']] : []), ...(timing.length > 0 ? [['availability', 'Availability']] : [])].map(([key, label]) => (
                                <button key={key} className={`tab-btn ${tab === key ? 'active' : ''}`} onClick={() => setTab(key)}>{label}</button>
                            ))}
                        </div>

                        {/* Overview Tab */}
                        {tab === 'overview' && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                <div className="card">
                                    <h3 className="mb-4">About Me</h3>
                                    <p style={{ lineHeight: 1.8 }}>{about}</p>
                                </div>
                                {teachingStyle && (
                                    <div className="card">
                                        <h3 className="mb-4">Teaching Methodology</h3>
                                        <p style={{ lineHeight: 1.8 }}>{teachingStyle}</p>
                                    </div>
                                )}
                                {certifications.length > 0 && (
                                    <div className="card">
                                        <h3 className="mb-4">Certifications & Achievements</h3>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                                            {certifications.map(c => (
                                                <span key={c} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'var(--warning-alpha)', color: '#92400E', padding: '6px 12px', borderRadius: 'var(--r-full)', fontSize: '0.875rem', fontWeight: 600 }}>
                                                    <Award size={14} /> {c}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                {language.length > 0 && (
                                    <div className="card">
                                        <h3 className="mb-4">Languages</h3>
                                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                            {language.map(l => <span key={l} className="badge badge-neutral" style={{ fontSize: '0.875rem' }}><Globe size={12} /> {l}</span>)}
                                        </div>
                                    </div>
                                )}
                                {subjects.length > 0 && (
                                    <div className="card">
                                        <h3 className="mb-4">Subjects</h3>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                            {subjects.map(s => <span key={s} className="badge badge-primary" style={{ fontSize: '0.9rem', padding: '6px 14px' }}>{s}</span>)}
                                        </div>
                                    </div>
                                )}
                                {classes.length > 0 && (
                                    <div className="card">
                                        <h3 className="mb-4">Classes</h3>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                            {classes.map(c => <span key={c} className="badge badge-neutral" style={{ fontSize: '0.9rem', padding: '6px 14px' }}>{c}</span>)}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Reviews Tab */}
                        {tab === 'reviews' && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                <div className="card" style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
                                    <div style={{ textAlign: 'center' }}>
                                        <div style={{ fontSize: '3.5rem', fontWeight: 800, lineHeight: 1, color: 'var(--text-1)' }}>{rating}</div>
                                        <StarRating rating={rating} size={20} />
                                        <div style={{ color: 'var(--text-4)', marginTop: '4px', fontSize: '0.875rem' }}>{reviews} reviews</div>
                                    </div>
                                </div>
                                {reviewsList.map((r, i) => (
                                    <div key={i} className="card">
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--primary-alpha)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'var(--primary)' }}>
                                                    {r.parent.charAt(0)}
                                                </div>
                                                <div>
                                                    <div style={{ fontWeight: 600, fontSize: '0.9375rem' }}>{r.parent}</div>
                                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-4)' }}>{r.date}</div>
                                                </div>
                                            </div>
                                            <StarRating rating={r.rating} size={14} />
                                        </div>
                                        <p style={{ margin: 0, fontSize: '0.9375rem', lineHeight: 1.7 }}>{r.text}</p>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Subjects Tab */}
                        {tab === 'subjects' && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                {subjects.length > 0 && (
                                    <div className="card">
                                        <h3 className="mb-4">Subjects Taught</h3>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                            {subjects.map(s => <span key={s} className="badge badge-primary" style={{ fontSize: '0.9rem', padding: '6px 14px' }}>{s}</span>)}
                                        </div>
                                    </div>
                                )}
                                {classes.length > 0 && (
                                    <div className="card">
                                        <h3 className="mb-4">Classes Handled</h3>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                            {classes.map(c => <span key={c} className="badge badge-neutral" style={{ fontSize: '0.9rem', padding: '6px 14px' }}>{c}</span>)}
                                        </div>
                                    </div>
                                )}
                                {board.length > 0 && (
                                    <div className="card">
                                        <h3 className="mb-4">Board Expertise</h3>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                            {board.map(b => <span key={b} className="badge badge-verified" style={{ fontSize: '0.9rem', padding: '6px 14px' }}>{b}</span>)}
                                        </div>
                                    </div>
                                )}
                                {mode.length > 0 && (
                                    <div className="card">
                                        <h3 className="mb-4">Teaching Mode</h3>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                                            {mode.map(m => {
                                                const Icon = modeIcon[m] || Monitor;
                                                return <span key={m} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'var(--primary-alpha)', color: 'var(--primary)', padding: '8px 14px', borderRadius: 'var(--r-full)', fontWeight: 600, fontSize: '0.9rem' }}><Icon size={15} />{m}</span>;
                                            })}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Availability Tab */}
                        {tab === 'availability' && (
                            <div className="card">
                                <h3 className="mb-4">Batch Timings</h3>
                                {timing.map((t, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: 'var(--bg)', borderRadius: 'var(--r-lg)', marginBottom: '0.75rem', border: '1px solid var(--border)' }}>
                                        <div style={{ width: 40, height: 40, background: 'var(--primary-alpha)', borderRadius: 'var(--r-full)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <Clock size={18} color="var(--primary)" />
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: 600, color: 'var(--text-1)' }}>Batch {i + 1}</div>
                                            <div style={{ color: 'var(--text-3)', fontSize: '0.9rem' }}>{t}</div>
                                        </div>
                                        <span className="badge badge-success" style={{ marginLeft: 'auto' }}>Available</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Sticky Sidebar */}
                    <aside>
                        <div className="card card-lg" style={{ position: 'sticky', top: '88px' }}>
                            <h3 style={{ marginBottom: '1.25rem', fontSize: '1.125rem' }}>Get in Touch</h3>
                            {enquiryOpen ? (
                                <form onSubmit={handleEnquiry} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                    <input className="input" type="text" placeholder="Your name" value={enquiryData.name} onChange={e => setEnquiryData(p => ({ ...p, name: e.target.value }))} required />
                                    <input className="input" type="tel" placeholder="Mobile number" value={enquiryData.phone} onChange={e => setEnquiryData(p => ({ ...p, phone: e.target.value }))} required />
                                    <select className="input" value={enquiryData.cls} onChange={e => setEnquiryData(p => ({ ...p, cls: e.target.value }))} required>
                                        <option value="" disabled>Your child's class</option>
                                        {['Class 9', 'Class 10', 'Class 11', 'Class 12'].map(c => <option key={c}>{c}</option>)}
                                    </select>
                                    <textarea className="input" rows={3} placeholder="Brief requirement..." style={{ resize: 'none' }} value={enquiryData.requirement} onChange={e => setEnquiryData(p => ({ ...p, requirement: e.target.value }))} />
                                    <button type="submit" className="btn btn-primary btn-block">Send Enquiry</button>
                                    <button type="button" onClick={() => setEnquiryOpen(false)} className="btn btn-ghost btn-block btn-sm">Cancel</button>
                                </form>
                            ) : (
                                <>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
                                        {[
                                            { label: 'Experience', val: `${experience}+ Years` },
                                            { label: 'Rating', val: `${rating} / 5.0` },
                                            ...(reviews > 0 ? [{ label: 'Reviews', val: `${reviews} Parent Reviews` }] : []),
                                            ...(students > 0 ? [{ label: 'Students', val: `${students}+ Taught` }] : []),
                                        ].map(item => (
                                            <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border)' }}>
                                                <span style={{ color: 'var(--text-3)', fontSize: '0.9rem' }}>{item.label}</span>
                                                <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.val}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                                        <button onClick={() => setEnquiryOpen(true)} className="btn btn-primary btn-block">Send Enquiry</button>
                                        <a href="https://wa.me/919876543210" target="_blank" rel="noopener" className="btn btn-block" style={{ background: '#25D366', color: '#fff', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '0.75rem', borderRadius: 'var(--r-lg)', fontWeight: 600, textDecoration: 'none', fontSize: '1rem' }}>
                                            <MessageCircle size={18} /> WhatsApp
                                        </a>
                                    </div>
                                </>
                            )}
                        </div>
                    </aside>
                </div>
            </div>

            {/* Mobile sticky footer bar */}
            <div className="hide-desktop" style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: '#fff', borderTop: '1px solid var(--border)', padding: '0.875rem 1.25rem', display: 'flex', gap: '0.75rem', boxShadow: '0 -4px 16px rgba(0,0,0,0.1)' }}>
                <button onClick={() => setEnquiryOpen(true)} className="btn btn-primary" style={{ flex: 1 }}>Send Enquiry</button>
                <a href="https://wa.me/919876543210" target="_blank" rel="noopener" className="btn" style={{ background: '#25D366', color: '#fff', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', padding: '0.75rem 1rem', borderRadius: 'var(--r-lg)', fontWeight: 600, textDecoration: 'none' }}>
                    <MessageCircle size={18} />
                </a>
            </div>
        </div>
    );
}
