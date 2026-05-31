import React from 'react';

export default function SkillCard({ skill }) {
  const { name, level, category } = skill;

  // Choose a color theme based on Category
  const getCategoryColor = () => {
    switch (category.toLowerCase()) {
      case 'frontend':
        return 'hsl(var(--primary))';
      case 'backend':
        return 'hsl(var(--secondary))';
      default:
        return 'rgba(255, 255, 255, 0.4)';
    }
  };

  const accentColor = getCategoryColor();

  return (
    <div
      className="glass-card"
      style={{
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        borderLeft: `3px solid ${accentColor}`,
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span style={{ fontWeight: '700', fontSize: '1.05rem' }}>{name}</span>
        <span
          style={{
            fontSize: '0.85rem',
            fontWeight: '600',
            color: accentColor,
            background: `${accentColor}10`,
            padding: '2px 8px',
            borderRadius: '12px',
            border: `1px solid ${accentColor}30`,
          }}
        >
          {level}%
        </span>
      </div>

      {/* Progress Track */}
      <div
        style={{
          width: '100%',
          height: '6px',
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '3px',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* Fill */}
        <div
          style={{
            width: `${level}%`,
            height: '100%',
            background: `linear-gradient(90deg, ${accentColor}, rgba(255, 255, 255, 0.5))`,
            borderRadius: '3px',
            transition: 'width 1.5s cubic-bezier(0.1, 0.8, 0.2, 1)',
          }}
        />
      </div>
    </div>
  );
}
