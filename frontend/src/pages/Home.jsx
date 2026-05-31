import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowRight, Mail, Phone, MapPin, Send, ExternalLink, Code2, Database, Terminal, CheckCircle2, AlertCircle } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import SkillCard from '../components/SkillCard';

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [loadingSkills, setLoadingSkills] = useState(true);
  
  // Filtering states
  const [selectedTag, setSelectedTag] = useState('All');
  const [uniqueTags, setUniqueTags] = useState([]);

  // Contact Form states
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formStatus, setFormStatus] = useState({ loading: false, success: null, error: null });

  const location = useLocation();

  // Scroll to section from navigation
  useEffect(() => {
    if (location.state && location.state.scrollTo) {
      const section = document.getElementById(location.state.scrollTo);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
      // Clear location state
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  // Fetch portfolio data
  useEffect(() => {
    fetch('/api/projects')
      .then((res) => res.json())
      .then((data) => {
        setProjects(Array.isArray(data) ? data : []);
        setLoadingProjects(false);

        // Extract unique tags from projects
        if (Array.isArray(data)) {
          const tags = new Set(['All']);
          data.forEach((p) => {
            p.tags.split(',').forEach((tag) => tags.add(tag.trim()));
          });
          setUniqueTags(Array.from(tags));
        }
      })
      .catch((err) => {
        console.error('Error fetching projects:', err);
        setLoadingProjects(false);
      });

    fetch('/api/skills')
      .then((res) => res.json())
      .then((data) => {
        setSkills(Array.isArray(data) ? data : []);
        setLoadingSkills(false);
      })
      .catch((err) => {
        console.error('Error fetching skills:', err);
        setLoadingSkills(false);
      });
  }, []);

  // Filtered projects
  const filteredProjects = selectedTag === 'All'
    ? projects
    : projects.filter((p) => p.tags.split(',').map(t => t.trim()).includes(selectedTag));

  // Group skills by category
  const skillsByCategory = skills.reduce((acc, skill) => {
    const cat = skill.category || 'Other';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});

  // Handle contact form submit
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ loading: true, success: null, error: null });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');

      setFormStatus({ loading: false, success: 'Thank you! Your message has been sent successfully.', error: null });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setFormStatus({ loading: false, success: null, error: err.message });
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div style={{ position: 'relative' }}>
      {/* Ambient background animations */}
      <div className="ambient-glow glow-primary" />
      <div className="ambient-glow glow-secondary" />

      {/* --- HERO SECTION --- */}
      <section
        id="hero"
        className="section animate-fade-in"
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          paddingTop: '120px',
        }}
      >
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <span
            style={{
              background: 'hsl(var(--primary) / 0.1)',
              color: 'hsl(var(--primary))',
              border: '1px solid hsl(var(--primary) / 0.2)',
              padding: '6px 16px',
              borderRadius: '20px',
              fontSize: '0.85rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              display: 'inline-block',
              marginBottom: '24px',
            }}
          >
            Welcome to my Portfolio
          </span>
          <h1
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              lineHeight: 1.1,
              fontWeight: 800,
              marginBottom: '24px',
            }}
          >
            Hi, I'm <span className="gradient-text">Haripreeth</span>
            <br />
            Full-Stack Developer
          </h1>
          <p
            style={{
              fontSize: 'clamp(1rem, 3vw, 1.25rem)',
              color: 'hsl(var(--text-secondary))',
              lineHeight: '1.6',
              marginBottom: '40px',
              maxWidth: '640px',
              marginLeft: 'auto',
              marginRight: 'auto',
            }}
          >
            I build highly performant, visual-forward, and user-centric web applications. Specializing in modern JavaScript libraries, Node.js backend stacks, and SQLite/PostgreSQL databases.
          </p>

          <div
            style={{
              display: 'flex',
              gap: '16px',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <a href="#projects" className="btn btn-primary">
              View My Work <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Let's Talk
            </a>
          </div>
        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="section">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">A brief overview of my background, journey, and design philosophy.</p>

        <div className="grid-2" style={{ alignItems: 'center', gap: '50px' }}>
          {/* About Image / Illustration */}
          <div
            className="glass-panel"
            style={{
              padding: '40px',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <div style={{ background: 'hsl(var(--primary) / 0.1)', padding: '12px', borderRadius: '12px', color: 'hsl(var(--primary))' }}>
                <Code2 size={28} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem' }}>Core Purpose</h3>
                <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.85rem' }}>Solving architectural and visual layout challenges.</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <div style={{ background: 'hsl(var(--secondary) / 0.1)', padding: '12px', borderRadius: '12px', color: 'hsl(var(--secondary))' }}>
                <Database size={28} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem' }}>Robust Backend</h3>
                <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.85rem' }}>Building fast databases, integrations, and server logic.</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '12px', color: 'hsl(var(--text-primary))' }}>
                <Terminal size={28} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem' }}>Interactive Tools</h3>
                <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.85rem' }}>Developing automations, CI/CD scripts, and APIs.</p>
              </div>
            </div>
          </div>

          {/* About Bio */}
          <div>
            <h3 style={{ fontSize: '1.75rem', marginBottom: '16px' }}>I merge code efficiency with visual design perfection</h3>
            <p style={{ color: 'hsl(var(--text-secondary))', marginBottom: '20px', lineHeight: '1.7' }}>
              For over 3 years, I have worked alongside scaling teams to craft high-utility web applications. I believe that developers shouldn't sacrifice aesthetic qualities for backend performance—both must be seamlessly integrated.
            </p>
            <p style={{ color: 'hsl(var(--text-secondary))', marginBottom: '30px', lineHeight: '1.7' }}>
              When I'm not writing database migrations or fine-tuning CSS layouts, you can find me analyzing open-source tools or researching visual web innovations. Let's collaborate on your next vision!
            </p>
            <a href="#contact" className="btn btn-primary">
              Send Me a Message
            </a>
          </div>
        </div>
      </section>

      {/* --- SKILLS SECTION --- */}
      <section id="skills" className="section">
        <h2 className="section-title">My Skills</h2>
        <p className="section-subtitle">Proficiencies in modern web frameworks, server integrations, and development tools.</p>

        {loadingSkills ? (
          <div style={{ textAlign: 'center', padding: '40px', color: 'hsl(var(--text-secondary))' }}>Loading skills...</div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            {Object.keys(skillsByCategory).map((category) => (
              <div key={category}>
                <h3
                  style={{
                    fontSize: '1.25rem',
                    marginBottom: '20px',
                    color: 'hsl(var(--text-primary))',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                    paddingBottom: '8px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}
                >
                  {category}
                </h3>
                <div className="grid-3">
                  {skillsByCategory[category].map((skill) => (
                    <SkillCard key={skill.id} skill={skill} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* --- PROJECTS SECTION --- */}
      <section id="projects" className="section">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">A curated selection of applications built with front-to-back integration.</p>

        {/* Project Tag Filters */}
        {uniqueTags.length > 1 && (
          <div
            style={{
              display: 'flex',
              gap: '10px',
              justifyContent: 'center',
              flexWrap: 'wrap',
              marginBottom: '40px',
            }}
          >
            {uniqueTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                style={{
                  background: selectedTag === tag ? 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--secondary)) 100%)' : 'rgba(13, 18, 34, 0.4)',
                  color: selectedTag === tag ? '#070a13' : 'hsl(var(--text-secondary))',
                  border: selectedTag === tag ? 'none' : '1px solid hsl(var(--border-color))',
                  padding: '8px 16px',
                  borderRadius: '20px',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'var(--transition-smooth)',
                }}
              >
                {tag}
              </button>
            ))}
          </div>
        )}

        {loadingProjects ? (
          <div style={{ textAlign: 'center', padding: '40px', color: 'hsl(var(--text-secondary))' }}>Loading projects...</div>
        ) : filteredProjects.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: 'hsl(var(--text-secondary))' }}>No projects found under this tag.</div>
        ) : (
          <div className="grid-3 animate-fade-in">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="section">
        <h2 className="section-title">Get in Touch</h2>
        <p className="section-subtitle">Have an exciting idea or project? Drop me a line and let's start co-creating.</p>

        <div className="grid-2" style={{ gap: '50px' }}>
          {/* Contact Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <h3 style={{ fontSize: '1.75rem', marginBottom: '10px' }}>Let's work together</h3>
            <p style={{ color: 'hsl(var(--text-secondary))', lineHeight: '1.6' }}>
              I am open to contract roles, consulting, and full-time engineering collaborations. Let me know how I can add value to your stack.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '10px' }}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={contactIconWrapperStyle}>
                  <Mail size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.9rem', color: 'hsl(var(--text-secondary))' }}>Email</h4>
                  <a href="mailto:hello@example.com" style={contactLinkStyle}>haripreeth@example.com</a>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={contactIconWrapperStyle}>
                  <Phone size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.9rem', color: 'hsl(var(--text-secondary))' }}>Phone</h4>
                  <a href="tel:+1234567890" style={contactLinkStyle}>+1 (234) 567-890</a>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={contactIconWrapperStyle}>
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.9rem', color: 'hsl(var(--text-secondary))' }}>Location</h4>
                  <span style={{ color: 'hsl(var(--text-primary))', fontWeight: '500' }}>Bengaluru, Karnataka, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form className="glass-panel" onSubmit={handleContactSubmit} style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }} className="form-row">
              <div>
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  required
                />
              </div>
              <div>
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="Project Discussion"
                required
              />
            </div>

            <div>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={5}
                placeholder="Tell me about your project details..."
                required
              />
            </div>

            {/* Status Feedback */}
            {formStatus.success && (
              <div style={successStatusStyle}>
                <CheckCircle2 size={16} />
                <span>{formStatus.success}</span>
              </div>
            )}
            {formStatus.error && (
              <div style={errorStatusStyle}>
                <AlertCircle size={16} />
                <span>{formStatus.error}</span>
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary"
              disabled={formStatus.loading}
              style={{ width: '100%', marginTop: '10px' }}
            >
              {formStatus.loading ? 'Sending...' : 'Send Message'} <Send size={16} />
            </button>
          </form>
        </div>
      </section>

      <style>{`
        @media (max-width: 550px) {
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

const contactIconWrapperStyle = {
  background: 'rgba(255, 255, 255, 0.02)',
  border: '1px solid rgba(255, 255, 255, 0.08)',
  color: 'hsl(var(--primary))',
  width: '44px',
  height: '44px',
  borderRadius: '10px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const contactLinkStyle = {
  color: 'hsl(var(--text-primary))',
  fontWeight: '600',
  textDecoration: 'none',
  transition: 'var(--transition-smooth)',
};

const successStatusStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  color: 'hsl(var(--success))',
  background: 'hsl(var(--success) / 0.1)',
  border: '1px solid hsl(var(--success) / 0.2)',
  padding: '12px 16px',
  borderRadius: '8px',
  fontSize: '0.9rem',
};

const errorStatusStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  color: 'hsl(var(--error))',
  background: 'hsl(var(--error) / 0.1)',
  border: '1px solid hsl(var(--error) / 0.2)',
  padding: '12px 16px',
  borderRadius: '8px',
  fontSize: '0.9rem',
};
