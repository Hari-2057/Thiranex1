const express = require('express');
const cors = require('cors');
const path = require('path');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const db = require('./db');
const { authenticateToken, JWT_SECRET } = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes

// --- Auth Routes ---
app.post('/api/admin/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required.' });
  }

  try {
    const user = await db.get('SELECT * FROM users WHERE username = ?', [username]);
    if (!user) {
      return res.status(401).json({ error: 'Invalid username or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid username or password.' });
    }

    const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, {
      expiresIn: '24h',
    });

    res.json({ token, username: user.username });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'An error occurred during login.' });
  }
});

// Check auth status
app.get('/api/admin/verify', authenticateToken, (req, res) => {
  res.json({ valid: true, user: req.user });
});

// --- Projects Routes ---
app.get('/api/projects', async (req, res) => {
  try {
    const projects = await db.all('SELECT * FROM projects ORDER BY sort_order ASC, id DESC');
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve projects.' });
  }
});

app.post('/api/projects', authenticateToken, async (req, res) => {
  const { title, description, image, tags, github_link, live_link, sort_order } = req.body;

  if (!title || !description || !image || !tags) {
    return res.status(400).json({ error: 'Title, description, image, and tags are required.' });
  }

  try {
    const result = await db.run(
      'INSERT INTO projects (title, description, image, tags, github_link, live_link, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [title, description, image, tags, github_link || '', live_link || '', sort_order || 0]
    );
    res.status(201).json({ id: result.id, message: 'Project created successfully.' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create project.' });
  }
});

app.put('/api/projects/:id', authenticateToken, async (req, res) => {
  const { id } = req.params;
  const { title, description, image, tags, github_link, live_link, sort_order } = req.body;

  if (!title || !description || !image || !tags) {
    return res.status(400).json({ error: 'Title, description, image, and tags are required.' });
  }

  try {
    const result = await db.run(
      'UPDATE projects SET title = ?, description = ?, image = ?, tags = ?, github_link = ?, live_link = ?, sort_order = ? WHERE id = ?',
      [title, description, image, tags, github_link || '', live_link || '', sort_order || 0, id]
    );

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Project not found.' });
    }

    res.json({ message: 'Project updated successfully.' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update project.' });
  }
});

app.delete('/api/projects/:id', authenticateToken, async (req, res) => {
  const { id } = req.params;

  try {
    const result = await db.run('DELETE FROM projects WHERE id = ?', [id]);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Project not found.' });
    }

    res.json({ message: 'Project deleted successfully.' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete project.' });
  }
});

// --- Skills Routes ---
app.get('/api/skills', async (req, res) => {
  try {
    const skills = await db.all('SELECT * FROM skills ORDER BY category ASC, level DESC');
    res.json(skills);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve skills.' });
  }
});

app.post('/api/skills', authenticateToken, async (req, res) => {
  const { name, level, category } = req.body;

  if (!name || level === undefined || !category) {
    return res.status(400).json({ error: 'Name, level, and category are required.' });
  }

  const numLevel = parseInt(level, 10);
  if (isNaN(numLevel) || numLevel < 0 || numLevel > 100) {
    return res.status(400).json({ error: 'Level must be a number between 0 and 100.' });
  }

  try {
    const result = await db.run(
      'INSERT INTO skills (name, level, category) VALUES (?, ?, ?)',
      [name, numLevel, category]
    );
    res.status(201).json({ id: result.id, message: 'Skill created successfully.' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create skill.' });
  }
});

app.put('/api/skills/:id', authenticateToken, async (req, res) => {
  const { id } = req.params;
  const { name, level, category } = req.body;

  if (!name || level === undefined || !category) {
    return res.status(400).json({ error: 'Name, level, and category are required.' });
  }

  const numLevel = parseInt(level, 10);
  if (isNaN(numLevel) || numLevel < 0 || numLevel > 100) {
    return res.status(400).json({ error: 'Level must be a number between 0 and 100.' });
  }

  try {
    const result = await db.run(
      'UPDATE skills SET name = ?, level = ?, category = ? WHERE id = ?',
      [name, numLevel, category, id]
    );

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Skill not found.' });
    }

    res.json({ message: 'Skill updated successfully.' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update skill.' });
  }
});

app.delete('/api/skills/:id', authenticateToken, async (req, res) => {
  const { id } = req.params;

  try {
    const result = await db.run('DELETE FROM skills WHERE id = ?', [id]);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Skill not found.' });
    }

    res.json({ message: 'Skill deleted successfully.' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete skill.' });
  }
});

// --- Contact Messages Routes ---
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'All fields (name, email, subject, message) are required.' });
  }

  try {
    const result = await db.run(
      'INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)',
      [name, email, subject, message]
    );
    res.status(201).json({ id: result.id, message: 'Message sent successfully.' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit contact message.' });
  }
});

app.get('/api/messages', authenticateToken, async (req, res) => {
  try {
    const messages = await db.all('SELECT * FROM messages ORDER BY created_at DESC');
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve messages.' });
  }
});

app.delete('/api/messages/:id', authenticateToken, async (req, res) => {
  const { id } = req.params;

  try {
    const result = await db.run('DELETE FROM messages WHERE id = ?', [id]);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Message not found.' });
    }

    res.json({ message: 'Message deleted successfully.' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete message.' });
  }
});

// Serve frontend in production
const frontendDistPath = path.resolve(__dirname, '../frontend/dist');
app.use(express.static(frontendDistPath));

app.get('*', (req, res) => {
  // If request is not an API request, serve the index.html from React static files
  if (!req.path.startsWith('/api')) {
    res.sendFile(path.join(frontendDistPath, 'index.html'), (err) => {
      if (err) {
        res.status(404).send('Static build not found. Running in development mode? Use port 5173 for frontend.');
      }
    });
  } else {
    res.status(404).json({ error: 'API endpoint not found.' });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});
