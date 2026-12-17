import React from 'react';
import { GraduationCap } from 'lucide-react';

export default function ProgramSwitcher({ activeProgram = 'BTECH', onChangeProgram, compact = false }) {
  const options = [
    { id: 'BTECH', label: 'B.Tech CSE', badge: '8 Subjects' },
    { id: 'BCA', label: 'BCA', badge: 'New' }
  ];

  return (
    <div
      role="tablist"
      aria-label="Select Degree Program"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        padding: compact ? '3px' : '4px',
        borderRadius: '999px',
        background: 'rgba(15, 23, 42, 0.9)',
        border: '1px solid rgba(56, 189, 248, 0.35)',
        boxShadow: '0 0 18px rgba(6, 182, 212, 0.16)'
      }}
    >
      {options.map((opt) => {
        const isActive = activeProgram === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChangeProgram && onChangeProgram(opt.id)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: compact ? '5px 12px' : '7px 16px',
              borderRadius: '999px',
              border: 'none',
              cursor: 'pointer',
              fontSize: compact ? '0.76rem' : '0.82rem',
              fontWeight: 800,
              transition: 'all 0.2s ease',
              background: isActive
                ? 'linear-gradient(135deg, #06b6d4, #3b82f6)'
                : 'transparent',
              color: isActive ? '#ffffff' : '#cbd5e1',
              boxShadow: isActive ? '0 0 14px rgba(56, 189, 248, 0.5)' : 'none'
            }}
          >
            <GraduationCap size={compact ? 13 : 15} />
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
