const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcryptjs');

const dbPath = path.resolve(__dirname, '../database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database at:', dbPath);
    initializeDatabase();
  }
});

// Helper for running queries with Promises
function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, changes: this.changes });
    });
  });
}

function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

function all(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

async function initializeDatabase() {
  try {
    // Create Users table
    await run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL
      )
    `);

    // Create Projects table
    await run(`
      CREATE TABLE IF NOT EXISTS projects (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        image TEXT NOT NULL,
        tags TEXT NOT NULL,
        github_link TEXT,
        live_link TEXT,
        sort_order INTEGER DEFAULT 0
      )
    `);

    // Create Skills table
    await run(`
      CREATE TABLE IF NOT EXISTS skills (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        level INTEGER NOT NULL CHECK (level >= 0 AND level <= 100),
        category TEXT NOT NULL
      )
    `);

    // Create Contact Messages table
    await run(`
      CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        subject TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log('Database tables verified/created successfully.');
    await seedData();
  } catch (error) {
    console.error('Database initialization failed:', error);
  }
}

async function seedData() {
  try {
    // Seed Admin if not exists
    const adminExists = await get('SELECT id FROM users WHERE username = ?', ['admin']);
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await run('INSERT INTO users (username, password) VALUES (?, ?)', ['admin', hashedPassword]);
      console.log('Default admin seeded (admin / admin123)');
    }

    // Seed Skills if empty
    const skillCount = await get('SELECT COUNT(*) as count FROM skills');
    if (skillCount.count === 0) {
      const defaultSkills = [
        // Frontend
        { name: 'React.js', level: 90, category: 'Frontend' },
        { name: 'JavaScript (ES6+)', level: 95, category: 'Frontend' },
        { name: 'HTML5 & CSS3', level: 92, category: 'Frontend' },
        { name: 'TypeScript', level: 85, category: 'Frontend' },
        // Backend
        { name: 'Node.js / Express.js', level: 88, category: 'Backend' },
        { name: 'Python / Flask', level: 75, category: 'Backend' },
        { name: 'REST APIs', level: 90, category: 'Backend' },
        // Database & Tools
        { name: 'SQLite / PostgreSQL', level: 82, category: 'Database' },
        { name: 'Git & GitHub', level: 90, category: 'Tools' },
        { name: 'Docker', level: 70, category: 'Tools' },
      ];

      for (const skill of defaultSkills) {
        await run(
          'INSERT INTO skills (name, level, category) VALUES (?, ?, ?)',
          [skill.name, skill.level, skill.category]
        );
      }
      console.log('Default skills seeded.');
    }

    // Seed Projects if empty
    const projectCount = await get('SELECT COUNT(*) as count FROM projects');
    if (projectCount.count === 0) {
      const defaultProjects = [
        {
          title: 'Aura - E-Commerce Dashboard',
          description: 'A beautiful glassmorphic administration panel for e-commerce sites, built with full sales analytics, user metrics, real-time updates, and customizable widgets.',
          image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=60',
          tags: 'React, Node.js, SQLite, CSS Grid, ChartJS',
          github_link: 'https://github.com',
          live_link: 'https://example.com',
          sort_order: 1
        },
        {
          title: 'Nebula - Space Exploration Engine',
          description: 'An interactive exploration portal utilizing NASA API data to render HD space photos, interactive 3D solar system components, and a custom galaxy map finder.',
          image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=60',
          tags: 'React, NASA API, Canvas, CSS Variables',
          github_link: 'https://github.com',
          live_link: 'https://example.com',
          sort_order: 2
        },
        {
          title: 'Chronos - Pomodoro Task Suite',
          description: 'A premium minimalist time tracker featuring multiple productivity modes, ambient music players, task tracking lists, and beautiful local analytics storage.',
          image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=600&auto=format&fit=crop&q=60',
          tags: 'React, Tailwind, LocalStorage, Context API',
          github_link: 'https://github.com',
          live_link: 'https://example.com',
          sort_order: 3
        }
      ];

      for (const project of defaultProjects) {
        await run(
          'INSERT INTO projects (title, description, image, tags, github_link, live_link, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)',
          [project.title, project.description, project.image, project.tags, project.github_link, project.live_link, project.sort_order]
        );
      }
      console.log('Default projects seeded.');
    }
  } catch (error) {
    console.error('Seeding database failed:', error);
  }
}

module.exports = {
  db,
  run,
  get,
  all
};
