import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Lock, LogOut, LayoutDashboard, User } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Check login state
  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsAdmin(!!token);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    setIsAdmin(false);
    navigate('/');
    setIsOpen(false);
  };

  const handleNavClick = (sectionId) => {
    setIsOpen(false);
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 1000,
        transition: 'var(--transition-smooth)',
        background: isScrolled ? 'rgba(7, 10, 19, 0.85)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        borderBottom: isScrolled ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid transparent',
        padding: isScrolled ? '12px 24px' : '20px 24px',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        {/* Logo */}
        <Link
          to="/"
          onClick={() => handleNavClick('hero')}
          style={{
            fontSize: '1.5rem',
            fontWeight: 800,
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span className="gradient-text">Portfolio.</span>
        </Link>

        {/* Desktop Navigation */}
        <div
          style={{
            display: 'none',
            alignItems: 'center',
            gap: '32px',
          }}
          className="desktop-menu"
        >
          <button onClick={() => handleNavClick('hero')} style={navLinkStyle}>Home</button>
          <button onClick={() => handleNavClick('about')} style={navLinkStyle}>About</button>
          <button onClick={() => handleNavClick('skills')} style={navLinkStyle}>Skills</button>
          <button onClick={() => handleNavClick('projects')} style={navLinkStyle}>Projects</button>
          <button onClick={() => handleNavClick('contact')} style={navLinkStyle}>Contact</button>

          <span style={{ width: '1px', height: '20px', background: 'rgba(255,255,255,0.1)' }}></span>

          {isAdmin ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <Link to="/admin" style={adminLinkStyle}>
                <LayoutDashboard size={18} />
                Dashboard
              </Link>
              <button onClick={handleLogout} style={logoutButtonStyle}>
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <Link to="/login" style={lockButtonStyle} title="Admin Login">
              <Lock size={16} />
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            color: 'hsl(var(--text-primary))',
            cursor: 'pointer',
          }}
          className="mobile-toggle"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div
          className="animate-fade-in"
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            width: '100%',
            background: 'rgba(7, 10, 19, 0.95)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            zIndex: 999,
          }}
        >
          <button onClick={() => handleNavClick('hero')} style={mobileNavLinkStyle}>Home</button>
          <button onClick={() => handleNavClick('about')} style={mobileNavLinkStyle}>About</button>
          <button onClick={() => handleNavClick('skills')} style={mobileNavLinkStyle}>Skills</button>
          <button onClick={() => handleNavClick('projects')} style={mobileNavLinkStyle}>Projects</button>
          <button onClick={() => handleNavClick('contact')} style={mobileNavLinkStyle}>Contact</button>

          <hr style={{ borderColor: 'rgba(255, 255, 255, 0.08)' }} />

          {isAdmin ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <Link to="/admin" onClick={() => setIsOpen(false)} style={mobileAdminLinkStyle}>
                <LayoutDashboard size={18} />
                Admin Dashboard
              </Link>
              <button onClick={handleLogout} style={mobileLogoutButtonStyle}>
                <LogOut size={16} />
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" onClick={() => setIsOpen(false)} style={mobileAdminLinkStyle}>
              <Lock size={16} />
              Admin Login
            </Link>
          )}
        </div>
      )}

      {/* Injecting media queries directly to avoid layout breaking */}
      <style>{`
        @media (max-width: 767px) {
          .desktop-menu { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
        @media (min-width: 768px) {
          .desktop-menu { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
      `}</style>
    </nav>
  );
}

// Styling definitions
const navLinkStyle = {
  background: 'none',
  border: 'none',
  color: 'hsl(var(--text-secondary))',
  fontSize: '1rem',
  fontWeight: '500',
  cursor: 'pointer',
  transition: 'var(--transition-smooth)',
  textDecoration: 'none',
};

navLinkStyle[':hover'] = {
  color: 'hsl(var(--primary))',
};

const mobileNavLinkStyle = {
  background: 'none',
  border: 'none',
  color: 'hsl(var(--text-primary))',
  fontSize: '1.2rem',
  fontWeight: '600',
  textAlign: 'left',
  cursor: 'pointer',
  padding: '8px 0',
};

const lockButtonStyle = {
  color: 'hsl(var(--text-secondary))',
  background: 'rgba(255, 255, 255, 0.03)',
  border: '1px solid rgba(255, 255, 255, 0.08)',
  padding: '8px',
  borderRadius: '8px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  transition: 'var(--transition-smooth)',
  textDecoration: 'none',
};

const adminLinkStyle = {
  color: 'hsl(var(--primary))',
  background: 'hsl(var(--primary) / 0.08)',
  border: '1px solid hsl(var(--primary) / 0.2)',
  padding: '8px 16px',
  borderRadius: '8px',
  fontSize: '0.9rem',
  fontWeight: '600',
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  cursor: 'pointer',
  transition: 'var(--transition-smooth)',
  textDecoration: 'none',
};

const logoutButtonStyle = {
  background: 'rgba(239, 68, 68, 0.08)',
  border: '1px solid rgba(239, 68, 68, 0.2)',
  color: '#ef4444',
  padding: '8px',
  borderRadius: '8px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  transition: 'var(--transition-smooth)',
};

const mobileAdminLinkStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  color: 'hsl(var(--primary))',
  textDecoration: 'none',
  fontSize: '1.1rem',
  fontWeight: '600',
  padding: '8px 0',
};

const mobileLogoutButtonStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  background: 'none',
  border: 'none',
  color: '#ef4444',
  fontSize: '1.1rem',
  fontWeight: '600',
  textAlign: 'left',
  cursor: 'pointer',
  padding: '8px 0',
};
