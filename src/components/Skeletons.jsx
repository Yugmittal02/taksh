import React from 'react';
import './Skeletons.css';

export function TableSkeleton({ rows = 5, columns = 5 }) {
    return (
        <div className="table-wrap">
            <table style={{ minWidth: '100%' }}>
                <thead>
                    <tr>
                        {Array.from({ length: columns }).map((_, i) => (
                            <th key={i}><div className="skeleton skeleton-text" /></th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {Array.from({ length: rows }).map((_, rowIndex) => (
                        <tr key={rowIndex}>
                            {Array.from({ length: columns }).map((_, colIndex) => (
                                <td key={colIndex}><div className="skeleton skeleton-text" /></td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export function CardSkeleton() {
    return (
        <div className="card" style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
            <div className="skeleton skeleton-circle" style={{ width: 48, height: 48, flexShrink: 0 }} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div className="skeleton skeleton-text" style={{ width: '60%' }} />
                <div className="skeleton skeleton-text" style={{ width: '40%' }} />
            </div>
            <div className="skeleton skeleton-text" style={{ width: '80px', height: '32px' }} />
        </div>
    );
}

export function StatSkeleton() {
    return (
        <div className="stat-card">
            <div className="skeleton skeleton-circle" style={{ width: 40, height: 40, marginBottom: '0.75rem' }} />
            <div className="skeleton skeleton-text" style={{ width: '50%', marginBottom: '8px' }} />
            <div className="skeleton skeleton-text" style={{ width: '80%', height: '2rem' }} />
        </div>
    );
}
