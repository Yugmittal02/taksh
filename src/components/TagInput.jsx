import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function TagInput({ tags = [], setTags, placeholder = "Type and press Enter", label, required }) {
    const [inputValue, setInputValue] = useState('');

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            const val = inputValue.trim();
            if (val && !tags.includes(val)) {
                setTags([...tags, val]);
            }
            setInputValue('');
        } else if (e.key === 'Backspace' && !inputValue && tags.length > 0) {
            setTags(tags.slice(0, -1));
        }
    };

    const removeTag = (indexToRemove) => {
        setTags(tags.filter((_, i) => i !== indexToRemove));
    };

    const handleContainerClick = (e) => {
        if (e.target.tagName !== 'BUTTON' && e.target.tagName !== 'svg') {
            const input = e.currentTarget.querySelector('input');
            if (input) input.focus();
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem', width: '100%' }}>
            {label && <label className="form-label" style={{ marginBottom: 0 }}>{label} {required && <span style={{color: 'var(--error)'}}>*</span>}</label>}
            <div 
                className="input" 
                onClick={handleContainerClick}
                style={{ 
                    display: 'flex', 
                    flexWrap: 'wrap', 
                    gap: '0.5rem', 
                    minHeight: '46px', 
                    padding: '8px 12px', 
                    height: 'auto', 
                    alignItems: 'center',
                    cursor: 'text'
                }}
            >
                {tags.map((tag, i) => (
                    <span 
                        key={i} 
                        style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            background: 'var(--primary-alpha2)', 
                            color: 'var(--primary-dark)', 
                            padding: '3px 8px', 
                            borderRadius: '6px', 
                            fontSize: '0.8125rem', 
                            fontWeight: 600,
                            lineHeight: 1
                        }}
                    >
                        {tag}
                        <button 
                            type="button" 
                            onClick={(e) => { e.stopPropagation(); removeTag(i); }} 
                            style={{ 
                                display: 'inline-flex', 
                                alignItems: 'center', 
                                justifyContent: 'center',
                                marginLeft: '6px', 
                                background: 'transparent', 
                                border: 'none', 
                                cursor: 'pointer', 
                                color: 'inherit',
                                padding: 0
                            }}
                        >
                            <X size={14} style={{ opacity: 0.7 }} />
                        </button>
                    </span>
                ))}
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={tags.length === 0 ? placeholder : ""}
                    style={{ 
                        flex: 1, 
                        minWidth: '120px', 
                        border: 'none', 
                        outline: 'none', 
                        background: 'transparent', 
                        color: 'var(--text-1)', 
                        fontSize: '0.9375rem', 
                        fontFamily: 'inherit',
                        padding: 0
                    }}
                />
            </div>
            {/* Hidden input to allow native form required validation without triggering 'not focusable' error */}
            <input type="text" tabIndex={-1} style={{ opacity: 0, width: 0, height: 0, position: 'absolute', pointerEvents: 'none' }} value={tags.join(',')} required={required && tags.length===0} onChange={()=>{}} />
            <div style={{ fontSize: '0.75rem', color: 'var(--text-4)', fontWeight: 500 }}>
                Type & press <kbd style={{background:'var(--surface-hover)', padding:'2px 4px', borderRadius:'4px', border:'1px solid var(--border)'}}>Enter</kbd> or <kbd style={{background:'var(--surface-hover)', padding:'2px 4px', borderRadius:'4px', border:'1px solid var(--border)'}}>,</kbd> to add {tags.length > 0 && `· ${tags.length} added`}
            </div>
        </div>
    );
}
