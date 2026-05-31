import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Briefcase, Award, MessageSquare, LogOut, Plus, Trash2, Edit2, X, PlusCircle, Save } from 'lucide-react';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('projects');
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Form states
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [projectForm, setProjectForm] = useState({
    title: '', description: '', image: '', tags: '', github_link: '', live_link: '', sort_order: 0
  });
  const [editingProjectId, setEditingProjectId] = useState(null);

  const [showSkillForm, setShowSkillForm] = useState(false);
  const [skillForm, setSkillForm] = useState({
    name: '', level: 80, category: 'Frontend'
  });
  const [editingSkillId, setEditingSkillId] = useState(null);

  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  // Verify auth token and load dashboard data
  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    const verifyAndLoad = async () => {
      try {
        const verifyRes = await fetch('/api/admin/verify', {
          headers: { 'Authorization': `Bearer ${token}` }
        });

        if (!verifyRes.ok) {
          localStorage.removeItem('token');
          localStorage.removeItem('username');
          navigate('/login');
          return;
        }

        // Fetch data
        const [projRes, skillRes, msgRes] = await Promise.all([
          fetch('/api/projects'),
          fetch('/api/skills'),
          fetch('/api/messages', { headers: { 'Authorization': `Bearer ${token}` } })
        ]);

        const projData = await projRes.json();
        const skillData = await skillRes.json();
        const msgData = await msgRes.json();

        setProjects(Array.isArray(projData) ? projData : []);
        setSkills(Array.isArray(skillData) ? skillData : []);
        setMessages(Array.isArray(msgData) ? msgData : []);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setError('Failed to load dashboard content.');
      } finally {
        setLoading(false);
      }
    };

    verifyAndLoad();
  }, [token, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/');
  };

  // --- Projects CRUD Operations ---
  const handleProjectSubmit = async (e) => {
    e.preventDefault();
    const method = editingProjectId ? 'PUT' : 'POST';
    const url = editingProjectId ? `/api/projects/${editingProjectId}` : '/api/projects';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(projectForm)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit project.');

      // Refresh list
      const projRes = await fetch('/api/projects');
      const projData = await projRes.json();
      setProjects(projData);

      // Reset Form
      setProjectForm({ title: '', description: '', image: '', tags: '', github_link: '', live_link: '', sort_order: 0 });
      setEditingProjectId(null);
      setShowProjectForm(false);
    } catch (err) {
      alert(err.message);
    }
  };

  const startEditProject = (proj) => {
    setEditingProjectId(proj.id);
    setProjectForm({
      title: proj.title,
      description: proj.description,
      image: proj.image,
      tags: proj.tags,
      github_link: proj.github_link || '',
      live_link: proj.live_link || '',
      sort_order: proj.sort_order || 0
    });
    setShowProjectForm(true);
  };

  const deleteProject = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;

    try {
      const res = await fetch(`/api/projects/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to delete project.');

      setProjects(projects.filter(p => p.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  // --- Skills CRUD Operations ---
  const handleSkillSubmit = async (e) => {
    e.preventDefault();
    const method = editingSkillId ? 'PUT' : 'POST';
    const url = editingSkillId ? `/api/skills/${editingSkillId}` : '/api/skills';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(skillForm)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit skill.');

      const skillRes = await fetch('/api/skills');
      const skillData = await skillRes.json();
      setSkills(skillData);

      setSkillForm({ name: '', level: 80, category: 'Frontend' });
      setEditingSkillId(null);
      setShowSkillForm(false);
    } catch (err) {
      alert(err.message);
    }
  };

  const startEditSkill = (skill) => {
    setEditingSkillId(skill.id);
    setSkillForm({
      name: skill.name,
      level: skill.level,
      category: skill.category
    });
    setShowSkillForm(true);
  };

  const deleteSkill = async (id) => {
    if (!window.confirm('Are you sure you want to delete this skill?')) return;

    try {
      const res = await fetch(`/api/skills/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to delete skill.');

      setSkills(skills.filter(s => s.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  // --- Contact Message Operations ---
  const deleteMessage = async (id) => {
    if (!window.confirm('Delete this message permanently?')) return;

    try {
      const res = await fetch(`/api/messages/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to delete message.');

      setMessages(messages.filter(m => m.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <h3>Verifying credentials and loading workspace details...</h3>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'hsl(var(--bg-deep))',
        paddingTop: '90px',
        paddingLeft: '24px',
        paddingRight: '24px',
        paddingBottom: '60px',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Top Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '40px',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div>
            <h1 style={{ fontSize: '2.25rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <LayoutDashboard style={{ color: 'hsl(var(--primary))' }} /> Dashboard
            </h1>
            <p style={{ color: 'hsl(var(--text-secondary))', marginTop: '4px' }}>
              Welcome back, Administrator. Add or edit your portfolio elements.
            </p>
          </div>

          <button onClick={handleLogout} className="btn btn-secondary" style={{ display: 'flex', gap: '8px', color: '#ef4444', borderColor: 'rgba(239,68,68,0.2)' }}>
            <LogOut size={16} /> Logout
          </button>
        </div>

        {/* Dashboard Tabs & Content grid */}
        <div className="grid-3" style={{ gridTemplateColumns: '250px 1fr', gap: '30px' }} id="dashboard-layout">
          {/* Tabs Sidebar */}
          <div className="glass-panel" style={{ padding: '20px', height: 'fit-content', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button
              onClick={() => setActiveTab('projects')}
              style={activeTab === 'projects' ? activeTabStyle : inactiveTabStyle}
            >
              <Briefcase size={18} /> Projects
            </button>
            <button
              onClick={() => setActiveTab('skills')}
              style={activeTab === 'skills' ? activeTabStyle : inactiveTabStyle}
            >
              <Award size={18} /> Skills
            </button>
            <button
              onClick={() => setActiveTab('messages')}
              style={activeTab === 'messages' ? activeTabStyle : inactiveTabStyle}
            >
              <MessageSquare size={18} /> Messages
              {messages.length > 0 && (
                <span style={badgeStyle}>{messages.length}</span>
              )}
            </button>
          </div>

          {/* Main Workspace content */}
          <div className="glass-panel" style={{ padding: '32px' }}>
            
            {/* PROJECTS TAB */}
            {activeTab === 'projects' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <h2 style={{ fontSize: '1.5rem' }}>Manage Projects</h2>
                  {!showProjectForm && (
                    <button onClick={() => setShowProjectForm(true)} className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                      <Plus size={16} /> Add Project
                    </button>
                  )}
                </div>

                {showProjectForm && (
                  <form onSubmit={handleProjectSubmit} style={formBoxStyle}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <h3 style={{ fontSize: '1.1rem' }}>{editingProjectId ? 'Edit Project' : 'New Project'}</h3>
                      <button
                        type="button"
                        onClick={() => {
                          setShowProjectForm(false);
                          setEditingProjectId(null);
                          setProjectForm({ title: '', description: '', image: '', tags: '', github_link: '', live_link: '', sort_order: 0 });
                        }}
                        style={closeFormButtonStyle}
                      >
                        <X size={18} />
                      </button>
                    </div>

                    <div style={formGridStyle}>
                      <div>
                        <label>Title</label>
                        <input
                          type="text"
                          value={projectForm.title}
                          onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                          placeholder="Project Title"
                          required
                        />
                      </div>
                      <div>
                        <label>Image URL</label>
                        <input
                          type="url"
                          value={projectForm.image}
                          onChange={(e) => setProjectForm({ ...projectForm, image: e.target.value })}
                          placeholder="https://images.unsplash.com/..."
                          required
                        />
                      </div>
                      <div>
                        <label>Tags (comma separated)</label>
                        <input
                          type="text"
                          value={projectForm.tags}
                          onChange={(e) => setProjectForm({ ...projectForm, tags: e.target.value })}
                          placeholder="React, Node.js, SQLite"
                          required
                        />
                      </div>
                      <div>
                        <label>Sort Order</label>
                        <input
                          type="number"
                          value={projectForm.sort_order}
                          onChange={(e) => setProjectForm({ ...projectForm, sort_order: parseInt(e.target.value) || 0 })}
                        />
                      </div>
                      <div>
                        <label>GitHub Link</label>
                        <input
                          type="url"
                          value={projectForm.github_link}
                          onChange={(e) => setProjectForm({ ...projectForm, github_link: e.target.value })}
                          placeholder="https://github.com/..."
                        />
                      </div>
                      <div>
                        <label>Live Link</label>
                        <input
                          type="url"
                          value={projectForm.live_link}
                          onChange={(e) => setProjectForm({ ...projectForm, live_link: e.target.value })}
                          placeholder="https://live-app.com"
                        />
                      </div>
                    </div>

                    <div style={{ marginTop: '16px' }}>
                      <label>Description</label>
                      <textarea
                        value={projectForm.description}
                        onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                        placeholder="Detailed project description..."
                        rows={3}
                        required
                      />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ marginTop: '16px', padding: '8px 16px', fontSize: '0.9rem' }}>
                      <Save size={16} /> {editingProjectId ? 'Save Changes' : 'Create Project'}
                    </button>
                  </form>
                )}

                {/* Projects List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {projects.map((proj) => (
                    <div key={proj.id} style={rowItemStyle}>
                      <img src={proj.image} alt={proj.title} style={rowImageStyle} />
                      <div style={{ flexGrow: 1 }}>
                        <h4 style={{ fontSize: '1.1rem' }}>{proj.title}</h4>
                        <span style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))' }}>Tags: {proj.tags}</span>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button onClick={() => startEditProject(proj)} style={rowEditBtnStyle}>
                          <Edit2 size={16} />
                        </button>
                        <button onClick={() => deleteProject(proj.id)} style={rowDeleteBtnStyle}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                  {projects.length === 0 && <p style={{ color: 'hsl(var(--text-muted))' }}>No projects available.</p>}
                </div>
              </div>
            )}

            {/* SKILLS TAB */}
            {activeTab === 'skills' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <h2 style={{ fontSize: '1.5rem' }}>Manage Skills</h2>
                  {!showSkillForm && (
                    <button onClick={() => setShowSkillForm(true)} className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                      <Plus size={16} /> Add Skill
                    </button>
                  )}
                </div>

                {showSkillForm && (
                  <form onSubmit={handleSkillSubmit} style={formBoxStyle}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <h3 style={{ fontSize: '1.1rem' }}>{editingSkillId ? 'Edit Skill' : 'New Skill'}</h3>
                      <button
                        type="button"
                        onClick={() => {
                          setShowSkillForm(false);
                          setEditingSkillId(null);
                          setSkillForm({ name: '', level: 80, category: 'Frontend' });
                        }}
                        style={closeFormButtonStyle}
                      >
                        <X size={18} />
                      </button>
                    </div>

                    <div style={formGridStyle}>
                      <div>
                        <label>Skill Name</label>
                        <input
                          type="text"
                          value={skillForm.name}
                          onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })}
                          placeholder="e.g. React.js, GraphQL"
                          required
                        />
                      </div>
                      <div>
                        <label>Level (0 - 100)</label>
                        <input
                          type="number"
                          value={skillForm.level}
                          onChange={(e) => setSkillForm({ ...skillForm, level: parseInt(e.target.value) || 0 })}
                          min="0"
                          max="100"
                          required
                        />
                      </div>
                      <div>
                        <label>Category</label>
                        <select
                          value={skillForm.category}
                          onChange={(e) => setSkillForm({ ...skillForm, category: e.target.value })}
                        >
                          <option value="Frontend">Frontend</option>
                          <option value="Backend">Backend</option>
                          <option value="Database">Database</option>
                          <option value="Tools">Tools / Other</option>
                        </select>
                      </div>
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ marginTop: '16px', padding: '8px 16px', fontSize: '0.9rem' }}>
                      <Save size={16} /> {editingSkillId ? 'Save Changes' : 'Create Skill'}
                    </button>
                  </form>
                )}

                {/* Skills List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {skills.map((skill) => (
                    <div key={skill.id} style={rowItemStyle}>
                      <div style={{ flexGrow: 1 }}>
                        <h4 style={{ fontSize: '1.1rem' }}>{skill.name}</h4>
                        <span style={{ fontSize: '0.8rem', color: 'hsl(var(--primary))', background: 'hsl(var(--primary) / 0.1)', padding: '2px 8px', borderRadius: '12px' }}>
                          {skill.category}
                        </span>
                        <span style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))', marginLeft: '12px' }}>
                          Level: {skill.level}%
                        </span>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button onClick={() => startEditSkill(skill)} style={rowEditBtnStyle}>
                          <Edit2 size={16} />
                        </button>
                        <button onClick={() => deleteSkill(skill.id)} style={rowDeleteBtnStyle}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                  {skills.length === 0 && <p style={{ color: 'hsl(var(--text-muted))' }}>No skills available.</p>}
                </div>
              </div>
            )}

            {/* MESSAGES TAB */}
            {activeTab === 'messages' && (
              <div>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '24px' }}>Messages Inbox</h2>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      style={{
                        background: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                        borderRadius: '12px',
                        padding: '20px',
                        position: 'relative'
                      }}
                    >
                      <button
                        onClick={() => deleteMessage(msg.id)}
                        style={{
                          position: 'absolute',
                          right: '20px',
                          top: '20px',
                          background: 'none',
                          border: 'none',
                          color: '#ef4444',
                          cursor: 'pointer',
                          opacity: 0.7,
                          transition: 'var(--transition-smooth)'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
                        onMouseLeave={(e) => e.currentTarget.style.opacity = 0.7}
                      >
                        <Trash2 size={18} />
                      </button>

                      <div style={{ marginBottom: '12px' }}>
                        <h4 style={{ fontSize: '1.1rem', fontWeight: '700' }}>{msg.subject}</h4>
                        <p style={{ fontSize: '0.85rem', color: 'hsl(var(--text-secondary))', marginTop: '2px' }}>
                          From: <strong>{msg.name}</strong> ({msg.email}) • {new Date(msg.created_at).toLocaleString()}
                        </p>
                      </div>
                      
                      <p style={{ color: 'hsl(var(--text-primary))', whiteSpace: 'pre-wrap', fontSize: '0.95rem', lineHeight: '1.6' }}>
                        {msg.message}
                      </p>
                    </div>
                  ))}

                  {messages.length === 0 && (
                    <p style={{ color: 'hsl(var(--text-muted))', textAlign: 'center', padding: '40px' }}>
                      Your message box is currently empty.
                    </p>
                  )}
                </div>
              </div>
            )}

          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #dashboard-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

// Styling definitions
const activeTabStyle = {
  background: 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--secondary)) 100%)',
  color: '#070a13',
  border: 'none',
  padding: '12px 16px',
  borderRadius: '8px',
  fontSize: '1rem',
  fontWeight: '700',
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  cursor: 'pointer',
  textAlign: 'left',
  width: '100%',
  position: 'relative'
};

const inactiveTabStyle = {
  background: 'none',
  border: '1px solid transparent',
  color: 'hsl(var(--text-secondary))',
  padding: '12px 16px',
  borderRadius: '8px',
  fontSize: '1rem',
  fontWeight: '600',
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  cursor: 'pointer',
  textAlign: 'left',
  width: '100%',
  transition: 'var(--transition-smooth)'
};

const badgeStyle = {
  marginLeft: 'auto',
  background: 'hsl(var(--primary) / 0.2)',
  color: 'hsl(var(--primary))',
  padding: '2px 8px',
  borderRadius: '10px',
  fontSize: '0.75rem',
  fontWeight: '700'
};

const rowItemStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  background: 'rgba(255, 255, 255, 0.02)',
  border: '1px solid rgba(255, 255, 255, 0.05)',
  padding: '16px',
  borderRadius: '10px'
};

const rowImageStyle = {
  width: '60px',
  height: '60px',
  borderRadius: '6px',
  objectFit: 'cover'
};

const rowEditBtnStyle = {
  background: 'rgba(255, 255, 255, 0.03)',
  border: '1px solid rgba(255, 255, 255, 0.08)',
  color: 'hsl(var(--text-secondary))',
  padding: '8px',
  borderRadius: '6px',
  cursor: 'pointer',
  transition: 'var(--transition-smooth)'
};

const rowDeleteBtnStyle = {
  background: 'rgba(239, 68, 68, 0.05)',
  border: '1px solid rgba(239, 68, 68, 0.1)',
  color: '#ef4444',
  padding: '8px',
  borderRadius: '6px',
  cursor: 'pointer',
  transition: 'var(--transition-smooth)'
};

const formBoxStyle = {
  background: 'rgba(7, 10, 19, 0.8)',
  border: '1px solid hsl(var(--primary) / 0.2)',
  borderRadius: '12px',
  padding: '24px',
  marginBottom: '32px'
};

const formGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
  gap: '16px'
};

const closeFormButtonStyle = {
  background: 'none',
  border: 'none',
  color: 'hsl(var(--text-secondary))',
  cursor: 'pointer'
};
