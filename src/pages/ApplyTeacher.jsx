import { fetchCitySuggestions, fetchAreaSuggestions } from '../utils/rapidapi';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight, BookOpen, MapPin, User, Mail, Phone, Briefcase, FileText } from 'lucide-react';
import toast from 'react-hot-toast';
import { addTeacher, uploadImage, getAdminSettings } from '../services/api';
import { useFetch } from '../hooks/useFetch';

export default function ApplyTeacher() {
    const { data: settings } = useFetch(getAdminSettings);
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
    const [photoPreview, setPhotoPreview] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        city: '',
        area: '',
        qualification: '',
        experience: '',
        subjects: '',
        classes: '',
        mode: 'Online',
        bio: '',
        photo: ''
    });


    const [citySuggestions, setCitySuggestions] = useState([]);
    const [areaSuggestions, setAreaSuggestions] = useState([]);
    const [cityLoading, setCityLoading] = useState(false);
    const [areaLoading, setAreaLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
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
        } catch (err) {
            toast.error(err.message || 'Failed to upload photo');
        } finally {
            setIsUploadingPhoto(false);
        }
    };

    // Autocomplete for city
    const handleCityInput = async (e) => {
        handleChange(e);
        const val = e.target.value;
        setCityLoading(true);
        setCitySuggestions([]);
        if (val.length > 1) {
            const results = await fetchCitySuggestions(val);
            setCitySuggestions(results);
        }
        setCityLoading(false);
    };

    // Autocomplete for area (fallback to city search)
    const handleAreaInput = async (e) => {
        handleChange(e);
        const val = e.target.value;
        setAreaLoading(true);
        setAreaSuggestions([]);
        if (val.length > 1) {
            const results = await fetchAreaSuggestions(formData.city, val);
            setAreaSuggestions(results);
        }
        setAreaLoading(false);
    };

    // For city/area autocomplete (RapidAPI integration placeholder)
    // const handleCityInput = async (e) => { ... }
    // const handleAreaInput = async (e) => { ... }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        // Combine city and area for location string
        const location = `${formData.area}, ${formData.city}`;
        const formattedData = {
            ...formData,
            location,
            subjects: formData.subjects.split(',').map(s => s.trim()).filter(Boolean),
            classes: formData.classes.split(',').map(c => c.trim()).filter(Boolean),
            mode: [formData.mode]
        };
        
        try {
            await addTeacher(formattedData);
            setLoading(false);
            setSubmitted(true);
            toast.success('Application submitted! We will contact you soon.');
        } catch (err) {
            setLoading(false);
            toast.error(err.message || 'Failed to submit application');
        }
    };

    if (submitted) {
        return (
            <div className="container" style={{ padding: '8rem 2rem', textAlign: 'center' }}>
                <CheckCircle size={80} color="var(--success)" style={{ margin: '0 auto 2rem' }} />
                <h1 style={{ fontSize: '3rem', fontWeight: 800 }}>Application Sent!</h1>
                <p style={{ maxWidth: 600, margin: '1rem auto 2rem', fontSize: '1.25rem', color: 'var(--text-3)' }}>
                    Thank you for applying. Our team will review your profile and get in touch with you via email or phone within 48 hours.
                </p>
                <Link to="/" className="btn btn-primary btn-lg">Back to Home</Link>
            </div>
        );
    }

    if (settings && settings.allowTeacherRegistration === false) {
        return (
            <div className="container" style={{ padding: '8rem 2rem', textAlign: 'center' }}>
                <div style={{ background: 'var(--warning-alpha)', padding: '3rem', borderRadius: 'var(--r-2xl)', border: '1px solid var(--warning-light)', maxWidth: 600, margin: '0 auto' }}>
                    <Briefcase size={64} color="#92400E" style={{ margin: '0 auto 1.5rem' }} />
                    <h2 style={{ color: '#92400E', fontWeight: 800 }}>Registrations Paused</h2>
                    <p style={{ fontSize: '1.125rem', color: '#B45309', marginBottom: '2rem' }}>
                        We are currently not accepting new teacher applications. Please check back later or follow our social media for updates.
                    </p>
                    <Link to="/" className="btn btn-primary">Return Home</Link>
                </div>
            </div>
        );
    }

    return (
        <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
            {/* Premium Header */}
            <div style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1E1B4B 100%)', padding: '4rem 0 6rem', textAlign: 'center', color: '#fff' }}>
                <div className="container">
                    <span className="section-label" style={{ background: 'rgba(255,255,255,0.1)', color: '#fff' }}>Hiring Top Educators</span>
                    <h1 style={{ marginBottom: '1rem' }}>Join the TAKSH Network</h1>
                    <p style={{ fontSize: '1.25rem', opacity: 0.8, maxWidth: 600, margin: '0 auto' }}>
                        Reach thousands of students, manage your batches effortlessly, and grow your teaching career.
                    </p>
                </div>
            </div>

            <div className="container" style={{ marginTop: '-4rem', paddingBottom: '4rem' }}>
                <div className="card animate-fade-up" style={{ maxWidth: 800, margin: '0 auto', background: '#fff', padding: '3rem', boxShadow: 'var(--shadow-xl)' }}>
                    <h3 style={{ marginBottom: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>Professional Details</h3>
                    
                    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.5rem' }}>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <div style={{ width: 100, height: 100, borderRadius: '50%', background: 'var(--primary-alpha)', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px dashed var(--primary)' }}>
                                {photoPreview ? (
                                    <img src={photoPreview} alt="Upload preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                ) : (
                                    <User size={32} color="var(--primary)" />
                                )}
                                {isUploadingPhoto && <div style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700, textAlign: 'center' }}>Uploading...</div>}
                            </div>
                            <label style={{ cursor: 'pointer', marginTop: '1rem', color: 'var(--primary)', fontWeight: 600, fontSize: '0.875rem' }}>
                                + Upload Profile Photo (Optional)
                                <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handlePhotoChange} disabled={isUploadingPhoto} />
                            </label>
                        </div>
                        
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                            <div>
                                <label className="form-label"><User size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: 'middle' }} />Full Name*</label>
                                <input type="text" name="name" required className="input" placeholder="e.g. Ramesh Kumar" value={formData.name} onChange={handleChange} />
                            </div>
                            <div>
                                <label className="form-label"><Phone size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: 'middle' }} />Phone Number*</label>
                                <input type="tel" name="phone" required className="input" placeholder="+91 98765 43210" value={formData.phone} onChange={handleChange} />
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                            <div>
                                <label className="form-label"><Mail size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: 'middle' }} />Email Address*</label>
                                <input type="email" name="email" required className="input" placeholder="teacher@example.com" value={formData.email} onChange={handleChange} />
                            </div>
                            <div style={{ position: 'relative' }}>
                                <label className="form-label"><MapPin size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: 'middle' }} />City*</label>
                                <input type="text" name="city" required className="input" autoComplete="off" placeholder="e.g. Delhi" value={formData.city} onChange={handleCityInput} />
                                {cityLoading && <div style={{ position: 'absolute', right: 10, top: 38, fontSize: 12 }}>Loading...</div>}
                                {citySuggestions.length > 0 && (
                                    <ul style={{ position: 'absolute', left: 0, right: 0, top: 60, background: '#fff', border: '1px solid #eee', zIndex: 10, listStyle: 'none', margin: 0, padding: 0, borderRadius: 6, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                                        {citySuggestions.map((c, i) => (
                                            <li key={c + i} style={{ padding: '8px 16px', cursor: 'pointer' }} onClick={() => { setFormData(f => ({ ...f, city: c })); setCitySuggestions([]); }}>{c}</li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                            <div style={{ position: 'relative' }}>
                                <label className="form-label">Area*</label>
                                <input type="text" name="area" required className="input" autoComplete="off" placeholder="e.g. South Delhi, Lajpat Nagar" value={formData.area} onChange={handleAreaInput} />
                                {areaLoading && <div style={{ position: 'absolute', right: 10, top: 38, fontSize: 12 }}>Loading...</div>}
                                {areaSuggestions.length > 0 && (
                                    <ul style={{ position: 'absolute', left: 0, right: 0, top: 60, background: '#fff', border: '1px solid #eee', zIndex: 10, listStyle: 'none', margin: 0, padding: 0, borderRadius: 6, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                                        {areaSuggestions.map((a, i) => (
                                            <li key={a + i} style={{ padding: '8px 16px', cursor: 'pointer' }} onClick={() => { setFormData(f => ({ ...f, area: a })); setAreaSuggestions([]); }}>{a}</li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                            <div>
                                <label className="form-label"><Briefcase size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: 'middle' }} />Highest Qualification*</label>
                                <input type="text" name="qualification" required className="input" placeholder="e.g. M.Sc Mathematics" value={formData.qualification} onChange={handleChange} />
                            </div>
                            <div>
                                <label className="form-label">Years of Experience*</label>
                                <input type="number" name="experience" required min="0" className="input" placeholder="e.g. 5" value={formData.experience} onChange={handleChange} />
                            </div>
                        </div>

                        <div>
                            <label className="form-label"><BookOpen size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: 'middle' }} />Subjects You Teach (comma separated)*</label>
                            <input type="text" name="subjects" required className="input" placeholder="Mathematics, Physics, Chemistry..." value={formData.subjects} onChange={handleChange} />
                        </div>

                        <div>
                            <label className="form-label">Classes You Handle (comma separated)*</label>
                            <input type="text" name="classes" required className="input" placeholder="Class 10, Class 11, JEE..." value={formData.classes} onChange={handleChange} />
                        </div>

                        <div>
                            <label className="form-label">Preferred Teaching Mode*</label>
                            <select name="mode" required className="input" value={formData.mode} onChange={handleChange}>
                                <option value="Online">Online Only</option>
                                <option value="Home Tuition">Home Tuition</option>
                                <option value="Institute">At My Institute</option>
                                <option value="Flexible">Flexible (All)</option>
                            </select>
                        </div>

                        <div>
                            <label className="form-label"><FileText size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: 'middle' }} />Professional Bio*</label>
                            <textarea name="bio" required className="input" rows="4" placeholder="Briefly describe your teaching methodology and achievements to parents..." value={formData.bio} onChange={handleChange}></textarea>
                        </div>

                        <div style={{ marginTop: '1rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', textAlign: 'right' }}>
                            <Link to="/" className="btn btn-ghost" style={{ marginRight: '1rem' }}>Cancel</Link>
                            <button type="submit" disabled={loading} className="btn btn-primary btn-lg" style={{ minWidth: 200 }}>
                                {loading ? 'Submitting...' : 'Submit Application'}
                                {!loading && <ArrowRight size={18} />}
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}
