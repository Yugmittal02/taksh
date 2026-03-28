import { ShieldCheck, MapPin, Clock, BookOpen, Monitor, Home, Building } from 'lucide-react';
import { Link } from 'react-router-dom';
import StarRating from './StarRating';

const modeIcon = { 'Home Tuition': Home, 'Online': Monitor, 'Institute': Building };

export default function TeacherCard({ teacher, compact = false }) {
    const {
        id = teacher._id, name, initials, subjects = [], experience = 0, rating = 0,
        reviews = 0, location, mode = [], timing = [], verified, bio
    } = teacher;

    return (
        <div className="card card-hover" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%' }}>
            {/* Header */}
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                {/* Avatar */}
                <div style={{
                    width: 64, height: 64, borderRadius: '50%', overflow: 'hidden',
                    background: 'linear-gradient(135deg, var(--primary-alpha2), var(--secondary-alpha))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.375rem', fontWeight: 800, color: 'var(--primary)',
                    flexShrink: 0, border: '2px solid var(--border)',
                }}>
                    {teacher.photo ? <img src={teacher.photo} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : initials}
                </div>

                {/* Name & Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
                        <h4 style={{ margin: 0, fontSize: '1.0625rem' }}>{name}</h4>
                        {verified && (
                            <span className="badge badge-verified" style={{ fontSize: '10px' }}>
                                <ShieldCheck size={10} /> Verified
                            </span>
                        )}
                    </div>
                    <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-3)' }}>
                        {experience} yrs exp{subjects.length > 0 ? ` · ${subjects.slice(0, 2).join(', ')}` : ''}
                    </p>

                    {/* Rating */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                        <StarRating rating={rating} size={13} />
                        <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--text-2)' }}>{rating}</span>
                        <span style={{ fontSize: '0.8125rem', color: 'var(--text-4)' }}>({reviews} reviews)</span>
                    </div>
                </div>
            </div>

            {/* Bio */}
            {!compact && <p style={{
                fontSize: '0.875rem', color: 'var(--text-3)', lineHeight: 1.6, margin: 0,
                display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'
            }}>
                {bio}
            </p>}

            {/* Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {subjects.slice(0, 3).map(s => (
                    <span key={s} className="badge badge-primary" style={{ fontSize: '11px' }}>{s}</span>
                ))}
            </div>

            {/* Details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', color: 'var(--text-3)' }}>
                    <MapPin size={13} color="var(--text-4)" /> {location}
                </span>
                {timing.length > 0 && <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', color: 'var(--text-3)' }}>
                    <Clock size={13} color="var(--text-4)" /> {timing.join(' · ')}
                </span>}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {mode.map(m => {
                        const Icon = modeIcon[m] || Monitor;
                        return (
                            <span key={m} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8125rem', color: 'var(--primary)', background: 'var(--primary-alpha)', padding: '2px 8px', borderRadius: 'var(--r-full)', fontWeight: 500 }}>
                                <Icon size={11} /> {m}
                            </span>
                        );
                    })}
                </div>
            </div>

            {/* Footer CTA */}
            <div style={{ marginTop: 'auto', paddingTop: '0.75rem', borderTop: '1px solid var(--border)', display: 'flex', gap: '0.5rem' }}>
                <Link to={`/teacher-profile/${id}`} className="btn btn-primary btn-sm" style={{ flex: 1, textAlign: 'center' }}>
                    View Profile
                </Link>
                <button className="btn btn-ghost btn-sm" style={{ border: '1.5px solid var(--border)' }}>
                    <BookOpen size={15} />
                </button>
            </div>
        </div>
    );
}
