import { useState, useMemo } from 'react';
import { fetchCitySuggestions, fetchAreaSuggestions } from '../utils/rapidapi';
import { Search, MapPin, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import TeacherCard from '../components/TeacherCard';
import { getPublicTeachers } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import { suggestTeachers } from '../utils/teacherSuggestion';
import { CardSkeleton } from '../components/Skeletons';

import { CLASSES, getAvailableSubjects } from '../data/constants';

const BOARDS = ['CBSE', 'ICSE', 'IGCSE', 'IB', 'State Board'];
const MODES = ['Home Tuition', 'Online', 'Institute'];
const LANGS = ['Hindi', 'English', 'Telugu', 'Tamil', 'Bengali'];

function FilterSection({ title, children, defaultOpen = true }) {
    const [open, setOpen] = useState(defaultOpen);
    return (
        <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: open ? '1.25rem' : 0, marginBottom: '0.75rem' }}>
            <button onClick={() => setOpen(!open)} style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'none', border: 'none', cursor: 'pointer', padding: '0.75rem 0', fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-1)' }}>
                {title}
                <ChevronDown size={16} style={{ transform: open ? 'rotate(180deg)' : '', transition: '0.2s' }} />
            </button>
            {open && <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.25rem' }}>{children}</div>}
        </div>
    );
}

function CheckOption({ label, checked, onChange }) {
    return (
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9rem', color: 'var(--text-2)' }}>
            <input type="checkbox" checked={checked} onChange={onChange}
                style={{ width: 16, height: 16, accentColor: 'var(--primary)', cursor: 'pointer' }} />
            {label}
        </label>
    );
}

export default function SearchPage() {
    const [city, setCity] = useState('');
    const [area, setArea] = useState('');
    const [citySuggestions, setCitySuggestions] = useState([]);
    const [areaSuggestions, setAreaSuggestions] = useState([]);
    const [cityLoading, setCityLoading] = useState(false);
    const [areaLoading, setAreaLoading] = useState(false);
    const [subjects, setSubjects] = useState([]);
    const [classes, setClasses] = useState([]);
    const [boards, setBoards] = useState([]);
    const [modes, setModes] = useState([]);
    const [verifiedOnly, setVerifiedOnly] = useState(false);
    const [minExp, setMinExp] = useState(0);
    const [minRating, setMinRating] = useState(0);
    const [sort, setSort] = useState('rating');
    const [mobileFilters, setMobileFilters] = useState(false);

    const { data: allTeachers = [], loading, error } = useFetch(getPublicTeachers);

    const toggle = (arr, setArr, val) =>
        setArr(prev => prev.includes(val) ? prev.filter(v => v !== val) : [...prev, val]);

    const filtered = useMemo(() => {
        // Use the DSA-based suggestion algorithm
        const criteria = {
            city,
            area,
            subject: subjects[0] || '',
            minRating,
            minExp
        };
        let res = suggestTeachers(allTeachers || [], criteria);
        // Further filter for classes, boards, modes, verifiedOnly
        if (classes.length) res = res.filter(t => classes.some(c => t.classes.includes(c)));
        if (boards.length) res = res.filter(t => boards.some(b => t.board.includes(b)));
        if (modes.length) res = res.filter(t => modes.some(m => t.mode.includes(m)));
        if (verifiedOnly) res = res.filter(t => t.verified);
        // Sort by user-selected sort
        if (sort === 'experience') res = [...res].sort((a, b) => b.experience - a.experience);
        if (sort === 'reviews') res = [...res].sort((a, b) => b.reviews - a.reviews);
        // Default is already sorted by score (rating+exp)
        return res;
    }, [city, area, subjects, classes, boards, modes, verifiedOnly, minExp, minRating, sort, allTeachers]);

    const activeCount = subjects.length + classes.length + boards.length + modes.length + (verifiedOnly ? 1 : 0) + (minExp > 0 ? 1 : 0) + (minRating > 0 ? 1 : 0);

    const clearAll = () => { setSubjects([]); setClasses([]); setBoards([]); setModes([]); setVerifiedOnly(false); setMinExp(0); setMinRating(0); };

    // Autocomplete for city
    const handleCityInput = async (e) => {
        setCity(e.target.value);
        setCityLoading(true);
        setCitySuggestions([]);
        if (e.target.value.length > 1) {
            const results = await fetchCitySuggestions(e.target.value);
            setCitySuggestions(results);
        }
        setCityLoading(false);
    };

    // Autocomplete for area (fallback to city search)
    const handleAreaInput = async (e) => {
        setArea(e.target.value);
        setAreaLoading(true);
        setAreaSuggestions([]);
        if (e.target.value.length > 1) {
            const results = await fetchAreaSuggestions(city, e.target.value);
            setAreaSuggestions(results);
        }
        setAreaLoading(false);
    };

    const Filters = () => (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <h3 style={{ margin: 0, fontSize: '1rem' }}>Filters</h3>
                {activeCount > 0 && <button onClick={clearAll} className="btn btn-ghost btn-sm" style={{ color: 'var(--error)', fontSize: '0.8125rem', padding: '0.25rem 0.5rem' }}>Clear All ({activeCount})</button>}
            </div>

            {/* City */}
            <FilterSection title="City">
                <div style={{ position: 'relative' }}>
                    <MapPin size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-4)' }} />
                    <input className="input" type="text" value={city} onChange={handleCityInput}
                        autoComplete="off" placeholder="E.g. Delhi, Noida..." style={{ paddingLeft: '2rem', fontSize: '0.875rem' }} />
                    {cityLoading && <div style={{ position: 'absolute', right: 10, top: 38, fontSize: 12 }}>Loading...</div>}
                    {citySuggestions.length > 0 && (
                        <ul style={{ position: 'absolute', left: 0, right: 0, top: 60, background: '#fff', border: '1px solid #eee', zIndex: 10, listStyle: 'none', margin: 0, padding: 0, borderRadius: 6, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                            {citySuggestions.map((c, i) => (
                                <li key={c + i} style={{ padding: '8px 16px', cursor: 'pointer' }} onClick={() => { setCity(c); setCitySuggestions([]); }}>{c}</li>
                            ))}
                        </ul>
                    )}
                </div>
            </FilterSection>
            <FilterSection title="Area">
                <div style={{ position: 'relative' }}>
                    <input className="input" type="text" value={area} onChange={handleAreaInput}
                        autoComplete="off" placeholder="E.g. South Delhi, Lajpat Nagar..." style={{ paddingLeft: '1rem', fontSize: '0.875rem' }} />
                    {areaLoading && <div style={{ position: 'absolute', right: 10, top: 38, fontSize: 12 }}>Loading...</div>}
                    {areaSuggestions.length > 0 && (
                        <ul style={{ position: 'absolute', left: 0, right: 0, top: 60, background: '#fff', border: '1px solid #eee', zIndex: 10, listStyle: 'none', margin: 0, padding: 0, borderRadius: 6, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                            {areaSuggestions.map((a, i) => (
                                <li key={a + i} style={{ padding: '8px 16px', cursor: 'pointer' }} onClick={() => { setArea(a); setAreaSuggestions([]); }}>{a}</li>
                            ))}
                        </ul>
                    )}
                </div>
            </FilterSection>

            {/* Verified */}
            <FilterSection title="Verification">
                <CheckOption label="Verified Teachers Only ✓" checked={verifiedOnly} onChange={() => setVerifiedOnly(!verifiedOnly)} />
            </FilterSection>

            {/* Class */}
            <FilterSection title="Class">
                {CLASSES.map(c => <CheckOption key={c} label={c} checked={classes.includes(c)} onChange={() => { toggle(classes, setClasses, c); }} />)}
            </FilterSection>

            {/* Subjects */}
            <FilterSection title="Subject" defaultOpen={classes.length > 0}>
                {getAvailableSubjects(classes).map(s => <CheckOption key={s} label={s} checked={subjects.includes(s)} onChange={() => toggle(subjects, setSubjects, s)} />)}
            </FilterSection>

            {/* Board */}
            <FilterSection title="Board" defaultOpen={false}>
                {BOARDS.map(b => <CheckOption key={b} label={b} checked={boards.includes(b)} onChange={() => toggle(boards, setBoards, b)} />)}
            </FilterSection>

            {/* Mode */}
            <FilterSection title="Teaching Mode" defaultOpen={false}>
                {MODES.map(m => <CheckOption key={m} label={m} checked={modes.includes(m)} onChange={() => toggle(modes, setModes, m)} />)}
            </FilterSection>

            {/* Experience */}
            <FilterSection title="Experience (Years)" defaultOpen={false}>
                {[[0, 'Any'], [3, '3+'], [5, '5+'], [8, '8+'], [10, '10+']].map(([val, label]) => (
                    <label key={val} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: '0.9rem', color: 'var(--text-2)' }}>
                        <input type="radio" name="exp" checked={minExp === val} onChange={() => setMinExp(val)} style={{ accentColor: 'var(--primary)' }} />
                        {label} years
                    </label>
                ))}
            </FilterSection>

            {/* Rating */}
            <FilterSection title="Minimum Rating" defaultOpen={false}>
                {[[0, 'Any'], [4, '4.0+'], [4.5, '4.5+'], [4.8, '4.8+']].map(([val, label]) => (
                    <label key={val} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: '0.9rem', color: 'var(--text-2)' }}>
                        <input type="radio" name="rating" checked={minRating === val} onChange={() => setMinRating(val)} style={{ accentColor: 'var(--primary)' }} />
                        {label} ⭐
                    </label>
                ))}
            </FilterSection>
        </div>
    );

    return (
        <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
            {/* Search Header Bar */}
            <div style={{ background: 'var(--primary)', padding: '1.5rem 0' }}>
                <div className="container">
                    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
                        <div style={{ flex: 1, minWidth: 200, position: 'relative', display: 'flex', gap: '0.5rem' }}>
                            <div style={{ position: 'relative', flex: 1 }}>
                                <input type="text" value={city} onChange={handleCityInput} placeholder="City..."
                                    autoComplete="off" className="input" style={{ width: '100%', padding: '0.75rem 1rem', fontSize: '1rem', borderRadius: 8, border: 'none' }} />
                                {cityLoading && <div style={{ position: 'absolute', right: 10, top: 38, fontSize: 12 }}>Loading...</div>}
                                {citySuggestions.length > 0 && (
                                    <ul style={{ position: 'absolute', left: 0, right: 0, top: 60, background: '#fff', border: '1px solid #eee', zIndex: 10, listStyle: 'none', margin: 0, padding: 0, borderRadius: 6, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                                        {citySuggestions.map((c, i) => (
                                            <li key={c + i} style={{ padding: '8px 16px', cursor: 'pointer' }} onClick={() => { setCity(c); setCitySuggestions([]); }}>{c}</li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                            <div style={{ position: 'relative', flex: 1 }}>
                                <input type="text" value={area} onChange={handleAreaInput} placeholder="Area..."
                                    autoComplete="off" className="input" style={{ width: '100%', padding: '0.75rem 1rem', fontSize: '1rem', borderRadius: 8, border: 'none' }} />
                                {areaLoading && <div style={{ position: 'absolute', right: 10, top: 38, fontSize: 12 }}>Loading...</div>}
                                {areaSuggestions.length > 0 && (
                                    <ul style={{ position: 'absolute', left: 0, right: 0, top: 60, background: '#fff', border: '1px solid #eee', zIndex: 10, listStyle: 'none', margin: 0, padding: 0, borderRadius: 6, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                                        {areaSuggestions.map((a, i) => (
                                            <li key={a + i} style={{ padding: '8px 16px', cursor: 'pointer' }} onClick={() => { setArea(a); setAreaSuggestions([]); }}>{a}</li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </div>
                        <button className="hide-desktop btn btn-white btn-sm" onClick={() => setMobileFilters(true)}>
                            <SlidersHorizontal size={15} /> Filters {activeCount > 0 && `(${activeCount})`}
                        </button>
                    </div>
                </div>
            </div>

            <div className="container" style={{ padding: '2rem var(--s6)' }}>
                {/* Sort + Count Row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
                    <div>
                        <h2 style={{ margin: 0, fontSize: '1.25rem' }}>
                            {filtered.length} {filtered.length === 1 ? 'Teacher' : 'Teachers'} Found
                        </h2>
                        {activeCount > 0 && <p style={{ margin: '2px 0 0', fontSize: '0.875rem', color: 'var(--text-4)' }}>{activeCount} filter{activeCount > 1 ? 's' : ''} applied</p>}
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '0.875rem', color: 'var(--text-3)', fontWeight: 500 }}>Sort:</span>
                        {[['rating', 'Top Rated'], ['experience', 'Most Experienced'], ['reviews', 'Most Reviewed']].map(([val, label]) => (
                            <button key={val} onClick={() => setSort(val)} className={`chip ${sort === val ? 'active' : ''}`}>{label}</button>
                        ))}
                    </div>
                </div>

                <style>{`
                  @media (min-width: 1024px) {
                    .search-layout { display: grid !important; grid-template-columns: 280px 1fr !important; gap: 2rem !important; }
                    .filter-panel { display: block !important; }
                  }
                `}</style>

                <div className="search-layout" style={{ display: 'block' }}>
                    {/* Filter sidebar */}
                    <aside className="filter-panel" style={{ display: 'none' }}>
                        <div className="card" style={{ position: 'sticky', top: '88px' }}>
                            <Filters />
                        </div>
                    </aside>

                    {/* Results */}
                    <div>
                        {loading ? (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%,320px), 1fr))', gap: '1.5rem' }}>
                                {Array.from({ length: 6 }).map((_, i) => <div key={i} className="card"><CardSkeleton /></div>)}
                            </div>
                        ) : error ? (
                            <div className="card text-center" style={{ padding: '4rem 2rem', color: 'var(--error)' }}>
                                <h3>Failed to load teachers</h3>
                                <p>{error}</p>
                            </div>
                        ) : filtered.length === 0 ? (
                            <div className="card text-center" style={{ padding: '4rem 2rem' }}>
                                <Search size={48} color="var(--border-dark)" style={{ margin: '0 auto 1rem' }} />
                                <h3>No teachers found</h3>
                                <p>Try adjusting your filters or search in a different location.</p>
                                <button onClick={clearAll} className="btn btn-primary" style={{ marginTop: '1rem' }}>Clear All Filters</button>
                            </div>
                        ) : (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%,320px), 1fr))', gap: '1.5rem' }}>
                                {filtered.map(t => <TeacherCard key={t._id || t.id} teacher={t} />)}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile filter drawer */}
            {mobileFilters && (
                <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex' }}>
                    <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(2px)' }} onClick={() => setMobileFilters(false)} />
                    <div style={{ position: 'relative', width: 'min(85vw, 360px)', height: '100%', background: '#fff', boxShadow: 'var(--shadow-xl)', overflowY: 'auto', padding: '1.5rem', zIndex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ margin: 0 }}>Filters</h3>
                            <button onClick={() => setMobileFilters(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={22} /></button>
                        </div>
                        <Filters />
                        <button onClick={() => setMobileFilters(false)} className="btn btn-primary btn-block" style={{ marginTop: '1.5rem' }}>
                            Show {filtered.length} Results
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
