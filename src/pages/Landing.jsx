import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
    MapPin, BookOpen, Users, GraduationCap, ShieldCheck, Star, ChevronDown, ChevronRight,
    CheckCircle, ArrowRight, Search, Zap, TrendingUp, Award, Heart, MessageCircle, Clock, Phone
} from 'lucide-react';
import StarRating from '../components/StarRating';
import { getTeachers, testimonials, stats, faqs } from '../data/mockData';
import { createEnquiry } from '../services/api';
import { CLASSES, getAvailableSubjects } from '../data/constants';

/* ──────────── FAQ Accordion Item ──────────── */
function FaqItem({ q, a }) {
    const [open, setOpen] = useState(false);
    return (
        <div className="accordion-item">
            <button className="accordion-trigger" aria-expanded={open} onClick={() => setOpen(!open)}>
                <span>{q}</span>
                <ChevronDown size={18} />
            </button>
            {open && <div className="accordion-content animate-fade-in"><p style={{ margin: 0 }}>{a}</p></div>}
        </div>
    );
}

/* ──────────── Trust Badge ──────────── */
function TrustBadge({ icon: Icon, label }) {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-2)', background: 'rgba(255,255,255,0.85)', padding: '6px 12px', borderRadius: 'var(--r-full)', border: '1px solid var(--border)', backdropFilter: 'blur(4px)' }}>
            <Icon size={14} color="var(--primary)" /> {label}
        </div>
    );
}

/* ──────────── Step Card ──────────── */
function StepCard({ num, title, desc }) {
    return (
        <div className="card card-hover text-center" style={{ flex: 1, minWidth: 220 }}>
            <div style={{ width: 44, height: 44, background: 'var(--primary)', borderRadius: 'var(--r-full)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1.125rem', margin: '0 auto 1rem' }}>
                {num}
            </div>
            <h4 style={{ marginBottom: '0.5rem' }}>{title}</h4>
            <p style={{ fontSize: '0.9rem', margin: 0 }}>{desc}</p>
        </div>
    );
}

/* ──────────── Benefit Row ──────────── */
function BenefitList({ items }) {
    return (
        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
            {items.map(item => (
                <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.9375rem', color: 'var(--text-2)' }}>
                    <CheckCircle size={18} color="var(--success)" style={{ flexShrink: 0, marginTop: '2px' }} />
                    {item}
                </li>
            ))}
        </ul>
    );
}

/* ──────────── MAIN COMPONENT ──────────── */
export default function Landing() {
    const navigate = useNavigate();
    const [query, setQuery] = useState({ location: '', cls: '', subject: '', board: '', mode: '' });

    const handleSearch = (e) => {
        e.preventDefault();
        navigate('/search');
    };

    const [enquiry, setEnquiry] = useState({
        name: '',
        mobile: '',
        location: '',
        cls: '',
        subject: '',
        timing: '',
        requirement: ''
    });

    const [loading, setLoading] = useState(false);

    const handleEnquirySubmit = async (e) => {
        e.preventDefault();
        if (!enquiry.name || !enquiry.mobile) {
            toast.error('Please fill in your name and mobile number.');
            return;
        }
        
        setLoading(true);
        try {
            await createEnquiry(enquiry);
            toast.success('Requirement submitted! Our team will contact you soon.', {
                duration: 5000,
                icon: '✅',
            });
            // Reset form
            setEnquiry({
                name: '',
                mobile: '',
                location: '',
                cls: '',
                subject: '',
                timing: '',
                requirement: ''
            });
        } catch (err) {
            toast.error(err.message || 'Failed to submit requirement');
        } finally {
            setLoading(false);
        }
    };


    return (
        <div>

            {/* ═══════════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════════ */}
            <section style={{
                background: 'linear-gradient(160deg, #f8faff 0%, #eef2ff 40%, #f0f9ff 100%)',
                padding: 'var(--s16) 0 var(--s20)',
                position: 'relative', overflow: 'hidden',
            }}>
                {/* Decorative circles */}
                <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: 400, height: 400, background: 'rgba(79,70,229,0.06)', borderRadius: '50%', pointerEvents: 'none' }} />
                <div style={{ position: 'absolute', bottom: '-60px', left: '-60px', width: 300, height: 300, background: 'rgba(14,165,233,0.07)', borderRadius: '50%', pointerEvents: 'none' }} />

                <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                    <div style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>

                        {/* Label */}
                        <span className="section-label animate-fade-up" style={{ marginBottom: '1.25rem', opacity: 0 }}>
                            <ShieldCheck size={13} /> Admin-Verified Teachers Only
                        </span>

                        {/* Headline */}
                        <h1 className="animate-fade-up animate-delay-1" style={{ marginBottom: '1.25rem', letterSpacing: '-0.035em', opacity: 0 }}>
                            Find the Best Tuition Teacher{' '}
                            <span className="gradient-text">Near You</span>
                        </h1>

                        {/* Sub-headline */}
                        <p className="animate-fade-up animate-delay-2" style={{ fontSize: '1.1875rem', maxWidth: 560, margin: '0 auto 2.5rem', color: 'var(--text-3)', lineHeight: 1.65, opacity: 0 }}>
                            Search verified tuition teachers by location, compare real parent reviews, and connect with the best educator for your child's success.
                        </p>

                        {/* ── Search Bar ── */}
                        <form onSubmit={handleSearch} className="animate-fade-up animate-delay-3 glass-panel" style={{
                            borderRadius: 'var(--r-2xl)', display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                            overflow: 'hidden', marginBottom: '2.5rem', opacity: 0,
                            border: '1px solid rgba(255,255,255,0.6)', padding: '6px', gap: '4px'
                        }}>
                            <div style={{ position: 'relative', background: '#fff', borderRadius: 'var(--r-xl)' }}>
                                <MapPin size={16} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }} />
                                <input type="text" placeholder="Enter location" value={query.location} onChange={e => setQuery({ ...query, location: e.target.value })}
                                    className="glass-search-input" style={{ width: '100%', padding: '1.125rem 1rem 1.125rem 2.75rem', border: 'none', outline: 'none', fontSize: '0.9375rem', borderRadius: 'var(--r-xl)' }} />
                            </div>
                            <div style={{ position: 'relative', background: '#fff', borderRadius: 'var(--r-xl)' }}>
                                <select value={query.cls} onChange={e => {
                                    const newCls = e.target.value;
                                    setQuery(prev => ({ 
                                        ...prev, 
                                        cls: newCls, 
                                        subject: getAvailableSubjects(newCls).includes(prev.subject) ? prev.subject : '' 
                                    }));
                                }}
                                    className="glass-search-input" style={{ width: '100%', padding: '1.125rem 1rem', border: 'none', outline: 'none', fontSize: '0.9375rem', cursor: 'pointer', color: query.cls ? 'var(--text-1)' : 'var(--text-4)' }}>
                                    <option value="">Select Class</option>
                                    {CLASSES.map(c => <option key={c}>{c}</option>)}
                                </select>
                            </div>
                            <div style={{ position: 'relative', background: '#fff', borderRadius: 'var(--r-xl)' }}>
                                <select value={query.subject} onChange={e => setQuery({ ...query, subject: e.target.value })}
                                    className="glass-search-input" style={{ width: '100%', padding: '1.125rem 1rem', border: 'none', outline: 'none', fontSize: '0.9375rem', cursor: 'pointer', color: query.subject ? 'var(--text-1)' : 'var(--text-4)' }}>
                                    <option value="">Select Subject</option>
                                    {getAvailableSubjects(query.cls).map(s => <option key={s}>{s}</option>)}
                                </select>
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ borderRadius: 'var(--r-xl)', margin: 0, padding: '1.125rem 1.5rem', fontSize: '0.9375rem', width: '100%' }}>
                                <Search size={18} /> Search
                            </button>
                        </form>

                        {/* Trust Badges */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
                            <TrustBadge icon={ShieldCheck} label="Verified Teachers" />
                            <TrustBadge icon={Heart} label="Parent Reviews" />
                            <TrustBadge icon={Users} label="Trusted by 15,000+ Families" />
                            <TrustBadge icon={MapPin} label="Nearby Search" />
                            <TrustBadge icon={Award} label="Admin-Approved Profiles" />
                        </div>

                        {/* Secondary CTA */}
                        <div style={{ marginTop: '2rem' }}>
                            <Link to="/apply-teacher" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-3)', fontSize: '0.9375rem', fontWeight: 600, textDecoration: 'none' }}>
                                Are you a teacher? Join as Teacher <ArrowRight size={16} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════
          STATS SECTION
      ═══════════════════════════════════════════ */}
            <section style={{ background: 'var(--primary)', padding: '3rem 0' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '2rem', textAlign: 'center' }}>
                        {stats.map(s => (
                            <div key={s.label}>
                                <div style={{ fontSize: '2rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.03em' }}>{s.value}</div>
                                <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', marginTop: '4px', fontWeight: 500 }}>{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════
          HOW IT WORKS
      ═══════════════════════════════════════════ */}
            <section id="how-it-works" className="page-section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <div className="section-head">
                        <span className="section-label"><Zap size={13} /> Simple & Transparent</span>
                        <h2>How It Works</h2>
                        <p>From searching to learning — the entire journey in three simple steps.</p>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', justifyContent: 'center' }}>
                        <StepCard num="1" title="Search by Location & Need" desc="Enter your area, class, subject, and board. Our platform instantly matches the best nearby teachers." />
                        <div style={{ display: 'flex', alignItems: 'center', paddingBottom: '2rem' }} className="hide-mobile">
                            <ArrowRight size={24} color="var(--border-dark)" />
                        </div>
                        <StepCard num="2" title="Review Verified Profiles" desc="Compare teacher profiles — ratings, experience, reviews, batch timings, and teaching style — all in one place." />
                        <div style={{ display: 'flex', alignItems: 'center', paddingBottom: '2rem' }} className="hide-mobile">
                            <ArrowRight size={24} color="var(--border-dark)" />
                        </div>
                        <StepCard num="3" title="Connect & Start Learning" desc="Send your requirement directly. The teacher responds, and your child starts attending — online or at home." />
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════
          WHY CHOOSE US
      ═══════════════════════════════════════════ */}
            <section id="why-choose-us" className="page-section">
                <div className="container">
                    <div className="section-head">
                        <span className="section-label"><TrendingUp size={13} /> Built for Everyone</span>
                        <h2>Why Choose TAKSH?</h2>
                        <p>A complete ecosystem that serves parents, students, and teachers equally well.</p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        {/* For Parents/Students */}
                        <div className="card card-lg" style={{ background: 'linear-gradient(135deg, #f8faff, #eef2ff)', border: '1.5px solid rgba(79,70,229,0.15)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.25rem' }}>
                                <div style={{ width: 44, height: 44, background: 'var(--primary)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Users size={22} color="#fff" />
                                </div>
                                <h3 style={{ margin: 0 }}>For Parents & Students</h3>
                            </div>
                            <BenefitList items={[
                                'Find the best verified teachers in your neighbourhood',
                                'Compare profiles, ratings, and genuine parent reviews',
                                'See experience, batch timings, and subject expertise',
                                'Submit your requirement in under 2 minutes',
                                'Choose home tuition, online, or centre-based learning',
                                'Safe, secure, and trusted by thousands of families',
                            ]} />
                        </div>

                        {/* For Teachers */}
                        <div className="card card-lg" style={{ background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)', border: '1.5px solid rgba(16,185,129,0.2)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.25rem' }}>
                                <div style={{ width: 44, height: 44, background: 'var(--success)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <GraduationCap size={22} color="#fff" />
                                </div>
                                <h3 style={{ margin: 0 }}>For Teachers</h3>
                            </div>
                            <BenefitList items={[
                                'Get discovered by parents searching locally and online',
                                'Receive student leads directly to your dashboard',
                                'Build a trusted, professionally verified profile',
                                'Manage notes, attendance, tests, and progress in one place',
                                'Grow your visibility across your city and online',
                                'Admin-approved onboarding ensures a quality platform',
                            ]} />
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════
          TEACHER ONBOARDING
      ═══════════════════════════════════════════ */}
            <section id="for-teachers" className="page-section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <div className="section-head">
                        <span className="section-label"><ShieldCheck size={13} /> Trusted Process</span>
                        <h2>Teacher Onboarding</h2>
                        <p>TAKSH maintains quality by verifying every teacher before they go live on the platform.</p>
                    </div>
                    <div style={{ maxWidth: 700, margin: '0 auto' }}>
                        {[
                            { step: '01', title: 'Fill Application Form', desc: 'Teachers apply with their name, contact, location, qualifications, experience, subjects, class levels, batch timings, teaching style, and a profile photo.' },
                            { step: '02', title: 'Admin Review & Verification', desc: 'Our admin team carefully reviews every application and verifies identity, qualifications, and teaching experience.' },
                            {
                                step: '03', title: 'Profile Created by Admin', desc: "After approval, admin creates the teacher's profile on the platform with all verified details."
                            },
                            { step: '04', title: 'Login Access Granted', desc: 'Teachers receive their login credentials only after admin approval — NO self-registration shortcut.' },
                            { step: '05', title: 'Dashboard Activated', desc: 'Teacher gets full access to their dashboard: notes, attendance, tests, AI tools, and student management.' },
                        ].map((item, i) => (
                            <div key={item.step} style={{ display: 'flex', gap: '1.25rem', paddingBottom: '1.75rem', position: 'relative' }}>
                                {i < 4 && <div style={{ position: 'absolute', left: '22px', top: '48px', bottom: 0, width: '2px', background: 'var(--border)', zIndex: 0 }} />}
                                <div style={{ width: 44, height: 44, background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: '0.875rem', flexShrink: 0, zIndex: 1 }}>
                                    {item.step}
                                </div>
                                <div style={{ paddingTop: '8px' }}>
                                    <h4 style={{ marginBottom: '4px' }}>{item.title}</h4>
                                    <p style={{ margin: 0, fontSize: '0.9rem' }}>{item.desc}</p>
                                </div>
                            </div>
                        ))}
                        <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                            <Link to="/apply-teacher" className="btn btn-primary btn-lg">Apply as a Teacher <ArrowRight size={18} /></Link>
                        </div>
                    </div>
                </div>
            </section>


            {/* ═══════════════════════════════════════════
          PARENT REQUIREMENT FORM
      ═══════════════════════════════════════════ */}
            <section className="page-section" style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1E1B4B 100%)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem', alignItems: 'center' }}>
                        {/* Left */}
                        <div>
                            <span className="section-label" style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--primary-light)' }}>
                                <Phone size={13} /> Quick Enquiry
                            </span>
                            <h2 style={{ color: '#fff', marginTop: '1rem', marginBottom: '1rem' }}>Submit Your Requirement in 2 Minutes</h2>
                            <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.75 }}>
                                Tell us what you're looking for. Our team and matched teachers will contact you within hours — no account needed.
                            </p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1.5rem' }}>
                                {['Sent directly to matched teachers', 'Admin team follows up personally', 'No registration required to submit'].map(item => (
                                    <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'rgba(255,255,255,0.8)', fontSize: '0.9375rem' }}>
                                        <CheckCircle size={16} color="var(--success)" /> {item}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Form */}
                        <div className="card card-lg" style={{ boxShadow: 'var(--shadow-xl)' }}>
                            <h3 style={{ marginBottom: '1.5rem' }}>Find the Right Teacher</h3>
                            <form onSubmit={handleEnquirySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div>
                                        <label className="form-label">Parent / Student Name</label>
                                        <input 
                                            className="input" 
                                            type="text" 
                                            placeholder="Your name" 
                                            value={enquiry.name} 
                                            onChange={e => setEnquiry({...enquiry, name: e.target.value})}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="form-label">Mobile Number</label>
                                        <input 
                                            className="input" 
                                            type="tel" 
                                            placeholder="+91 98765..." 
                                            value={enquiry.mobile}
                                            onChange={e => setEnquiry({...enquiry, mobile: e.target.value})}
                                            required
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="form-label">Location</label>
                                    <input 
                                        className="input" 
                                        type="text" 
                                        placeholder="E.g. South Delhi, Dwarka, Noida..." 
                                        value={enquiry.location}
                                        onChange={e => setEnquiry({...enquiry, location: e.target.value})}
                                    />
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div>
                                        <label className="form-label">Class</label>
                                        <select 
                                            className="input" 
                                            value={enquiry.cls} 
                                            onChange={e => setEnquiry({...enquiry, cls: e.target.value})}
                                        >
                                            <option value="">Select Class</option>
                                            {['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12', 'JEE/NEET'].map(c => <option key={c}>{c}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="form-label">Subject</label>
                                        <select 
                                            className="input" 
                                            value={enquiry.subject}
                                            onChange={e => setEnquiry({...enquiry, subject: e.target.value})}
                                        >
                                            <option value="">Select Subject</option>
                                            {['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'All Subjects'].map(s => <option key={s}>{s}</option>)}
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="form-label">Timing Preference</label>
                                    <select 
                                        className="input" 
                                        value={enquiry.timing}
                                        onChange={e => setEnquiry({...enquiry, timing: e.target.value})}
                                    >
                                        <option value="">When do you prefer classes?</option>
                                        {['Morning (6–9 AM)', 'Morning (9 AM–12 PM)', 'Afternoon', 'Evening (4–7 PM)', 'Evening (7–9 PM)', 'Flexible'].map(t => <option key={t}>{t}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="form-label">Learning Requirement</label>
                                    <textarea 
                                        className="input" 
                                        rows={3} 
                                        placeholder="E.g. Need a home tuition teacher for Class 12 Physics and Maths, CBSE board..." 
                                        style={{ resize: 'vertical' }} 
                                        value={enquiry.requirement}
                                        onChange={e => setEnquiry({...enquiry, requirement: e.target.value})}
                                    />
                                </div>
                                <button type="submit" disabled={loading} className="btn btn-primary btn-block" style={{ marginTop: '0.25rem' }}>
                                    {loading ? 'Submitting...' : <>Submit Requirement <ArrowRight size={17} /></>}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════
          TESTIMONIALS
      ═══════════════════════════════════════════ */}
            <section className="page-section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <div className="section-head">
                        <span className="section-label"><MessageCircle size={13} /> Real Feedback</span>
                        <h2>What Parents Say</h2>
                        <p>Trusted by thousands of families across India.</p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                        {testimonials.map((t, i) => (
                            <div key={i} className="card" style={{ borderTop: '3px solid var(--primary)' }}>
                                <StarRating rating={t.rating} size={16} />
                                <p style={{ margin: '1rem 0', fontStyle: 'italic', fontSize: '0.9375rem', lineHeight: 1.7 }}>"{t.text}"</p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--primary-alpha)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'var(--primary)', fontSize: '0.875rem' }}>
                                        {t.parent.charAt(0)}
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-1)' }}>{t.parent}</div>
                                        <div style={{ fontSize: '0.8125rem', color: 'var(--text-4)' }}>{t.city}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════
          FAQ
      ═══════════════════════════════════════════ */}
            <section className="page-section">
                <div className="container">
                    <div className="section-head">
                        <span className="section-label"><MessageCircle size={13} /> FAQs</span>
                        <h2>Common Questions</h2>
                        <p>Everything you need to know about finding and connecting with teachers on TAKSH.</p>
                    </div>
                    <div style={{ maxWidth: 720, margin: '0 auto' }}>
                        {faqs.map((faq, i) => <FaqItem key={i} q={faq.q} a={faq.a} />)}
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════
          FINAL CTA
      ═══════════════════════════════════════════ */}
            <section style={{ background: 'linear-gradient(135deg, var(--primary) 0%, #6366F1 60%, var(--secondary) 100%)', padding: '5rem 0', textAlign: 'center' }}>
                <div className="container">
                    <h2 style={{ color: '#fff', fontSize: '2.25rem', marginBottom: '1rem', maxWidth: 560, margin: '0 auto 1rem' }}>
                        Start Finding the Right Tuition Teacher Today
                    </h2>
                    <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.125rem', marginBottom: '2.5rem' }}>
                        Join 15,000+ families who have already found their perfect teacher on TAKSH.
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
                        <Link to="/search" className="btn btn-white btn-xl">
                            <Search size={20} /> Find a Teacher
                        </Link>
                        <Link to="/teacher-dashboard" className="btn btn-xl" style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', border: '2px solid rgba(255,255,255,0.3)' }}>
                            Join as Teacher <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

        </div>
    );
}
