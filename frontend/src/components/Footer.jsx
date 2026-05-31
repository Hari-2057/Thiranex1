import React from 'react';
import { Github, Linkedin, Twitter, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        background: 'rgba(7, 10, 19, 0.95)',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        padding: '40px 24px',
        position: 'relative',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px',
        }}
      >
        {/* Branding */}
        <div style={{ textAlign: 'center' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '800' }}>
            <span className="gradient-text">Portfolio</span>
          </h3>
          <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.9rem', marginTop: '4px' }}>
            Crafting premium interactive digital experiences.
          </p>
        </div>

        {/* Social Links */}
        <div style={{ display: 'flex', gap: '16px' }}>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" style={socialIconStyle} aria-label="GitHub">
            <Github size={20} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={socialIconStyle} aria-label="LinkedIn">
            <Linkedin size={20} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={socialIconStyle} aria-label="Twitter">
            <Twitter size={20} />
          </a>
        </div>

        <hr style={{ width: '100%', borderColor: 'rgba(255,255,255,0.05)', margin: '10px 0' }} />

        {/* Copyright and Back to Top */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            color: 'hsl(var(--text-muted))',
            fontSize: '0.85rem',
          }}
        >
          <p>© {new Date().getFullYear()} Personal Portfolio. All rights reserved.</p>
          <button
            onClick={scrollToTop}
            style={{
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              color: 'hsl(var(--text-secondary))',
              padding: '8px 12px',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'var(--transition-smooth)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'hsl(var(--primary))';
              e.currentTarget.style.color = 'hsl(var(--primary))';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
              e.currentTarget.style.color = 'hsl(var(--text-secondary))';
            }}
          >
            Back to Top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}

const socialIconStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '40px',
  height: '40px',
  borderRadius: '50%',
  background: 'rgba(255, 255, 255, 0.02)',
  border: '1px solid rgba(255, 255, 255, 0.05)',
  color: 'hsl(var(--text-secondary))',
  transition: 'var(--transition-smooth)',
  textDecoration: 'none',
};

socialIconStyle[':hover'] = {
  background: 'hsl(var(--primary) / 0.1)',
  color: 'hsl(var(--primary))',
  borderColor: 'hsl(var(--primary) / 0.3)',
};
