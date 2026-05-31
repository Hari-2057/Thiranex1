import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

export default function ProjectCard({ project }) {
  const { title, description, image, tags, github_link, live_link } = project;
  
  // Format tag string to array
  const tagsArray = tags.split(',').map((tag) => tag.trim());

  return (
    <div
      className="glass-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Project Image Panel */}
      <div
        style={{
          width: '100%',
          height: '200px',
          overflow: 'hidden',
          position: 'relative',
          background: '#0d1222',
        }}
      >
        <img
          src={image}
          alt={title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'var(--transition-slow)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.08) rotate(1deg)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
          }}
          onError={(e) => {
            // Fallback image if unsplash link is blocked
            e.target.src = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=60';
          }}
        />
        
        {/* Glow overlay */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'linear-gradient(to bottom, transparent 60%, rgba(7, 10, 19, 0.9))',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Content Container */}
      <div
        style={{
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          flexGrow: 1,
        }}
      >
        {/* Tags */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            marginBottom: '16px',
          }}
        >
          {tagsArray.map((tag, idx) => (
            <span
              key={idx}
              style={{
                fontSize: '0.75rem',
                fontWeight: '600',
                padding: '4px 10px',
                borderRadius: '20px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                color: 'hsl(var(--text-secondary))',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h3
          style={{
            fontSize: '1.25rem',
            fontWeight: '700',
            marginBottom: '12px',
            color: 'hsl(var(--text-primary))',
          }}
        >
          {title}
        </h3>

        {/* Description */}
        <p
          style={{
            fontSize: '0.9rem',
            color: 'hsl(var(--text-secondary))',
            lineHeight: '1.5',
            marginBottom: '20px',
            flexGrow: 1,
          }}
        >
          {description}
        </p>

        {/* Action Links */}
        <div
          style={{
            display: 'flex',
            gap: '16px',
            borderTop: '1px solid rgba(255,255,255,0.05)',
            paddingTop: '16px',
            marginTop: 'auto',
          }}
        >
          {github_link && (
            <a
              href={github_link}
              target="_blank"
              rel="noopener noreferrer"
              style={iconLinkStyle}
              onMouseEnter={(e) => e.currentTarget.style.color = 'hsl(var(--primary))'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'hsl(var(--text-secondary))'}
            >
              <Github size={18} /> Code
            </a>
          )}
          
          {live_link && (
            <a
              href={live_link}
              target="_blank"
              rel="noopener noreferrer"
              style={iconLinkStyle}
              onMouseEnter={(e) => e.currentTarget.style.color = 'hsl(var(--primary))'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'hsl(var(--text-secondary))'}
            >
              <ExternalLink size={18} /> Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

const iconLinkStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  color: 'hsl(var(--text-secondary))',
  fontSize: '0.85rem',
  fontWeight: '600',
  textDecoration: 'none',
  transition: 'var(--transition-smooth)',
};
