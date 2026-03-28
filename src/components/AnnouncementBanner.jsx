import React, { useState, useEffect } from 'react';
import { getActiveAnnouncements } from '../services/api';
import { Megaphone, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AnnouncementBanner() {
    const { user } = useAuth();
    const [announcements, setAnnouncements] = useState([]);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        getActiveAnnouncements()
            .then(data => {
                if (data && data.length > 0) {
                    const dismissed = JSON.parse(localStorage.getItem('dismissed_announcements') || '[]');
                    const userRole = user?.role || 'guest';
                    
                    const audienceMap = {
                        'admin': 'All Users',
                        'teacher': 'Teachers Only',
                        'student': 'Students Only',
                        'school': 'Parents Only'
                    };
                    const targetString = audienceMap[userRole] || 'All Users';

                    const relevant = data.filter(a => 
                        !dismissed.includes(a._id) && 
                        (a.targetAudience === 'All Users' || a.targetAudience === targetString)
                    );
                    
                    setAnnouncements(relevant);
                }
            })
            .catch(err => console.error("Banner fetch error", err));
    }, [user]);

    const dismissAnnouncement = (id) => {
        const dismissed = JSON.parse(localStorage.getItem('dismissed_announcements') || '[]');
        localStorage.setItem('dismissed_announcements', JSON.stringify([...dismissed, id]));
        setAnnouncements(prev => prev.filter(a => a._id !== id));
    };

    if (announcements.length === 0) return null;

    const latest = announcements[0];

    return (
        <div style={{
            background: 'linear-gradient(90deg, var(--primary) 0%, var(--secondary) 100%)',
            color: '#fff',
            padding: '10px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            zIndex: 1000,
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
            animation: 'slideDown 0.4s ease-out'
        }}>
            <style>{`
                @keyframes slideDown { from { transform: translateY(-100%); } to { transform: translateY(0); } }
            `}</style>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                <div style={{ background: 'rgba(255,255,255,0.2)', padding: '6px', borderRadius: '50%', display: 'flex', alignItems: 'center' }}>
                    <Megaphone size={14} />
                </div>
                <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    <strong style={{ marginRight: '12px', fontSize: '0.875rem' }}>{latest.title}</strong>
                    <span style={{ fontSize: '0.8125rem', opacity: 0.9 }}>{latest.message}</span>
                </div>
            </div>
            <button 
                onClick={() => dismissAnnouncement(latest._id)}
                className="btn btn-icon"
                style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', width: '28px', height: '28px' }}
            >
                <X size={14} />
            </button>
        </div>
    );
}
