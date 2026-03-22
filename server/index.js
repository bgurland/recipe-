const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

// --- Recipes ---

app.get('/api/recipes', (req, res) => {
  const { search, category } = req.query;
  let query = 'SELECT id, title, description, category, prep_time, cook_time, servings, created_at FROM recipes';
  const params = [];
  const conditions = [];

  if (search) {
    conditions.push("(title LIKE ? OR description LIKE ?)");
    params.push(`%${search}%`, `%${search}%`);
  }
  if (category) {
    conditions.push("category = ?");
    params.push(category);
  }
  if (conditions.length) query += ' WHERE ' + conditions.join(' AND ');
  query += ' ORDER BY created_at DESC';

  res.json(db.prepare(query).all(...params));
});

app.get('/api/recipes/:id', (req, res) => {
  const recipe = db.prepare('SELECT * FROM recipes WHERE id = ?').get(req.params.id);
  if (!recipe) return res.status(404).json({ error: 'Recipe not found' });
  const comments = db.prepare('SELECT * FROM comments WHERE recipe_id = ? ORDER BY created_at DESC').all(recipe.id);
  res.json({ ...recipe, comments });
});

const n = (v) => (v === undefined || v === '' ? null : v);

app.post('/api/recipes', (req, res) => {
  const { title, description, ingredients, instructions, category, prep_time, cook_time, servings } = req.body;
  if (!title || !ingredients || !instructions) {
    return res.status(400).json({ error: 'title, ingredients, and instructions are required' });
  }
  const result = db.prepare(
    `INSERT INTO recipes (title, description, ingredients, instructions, category, prep_time, cook_time, servings)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(title, n(description), ingredients, instructions, category || 'General', n(prep_time), n(cook_time), n(servings));
  res.status(201).json({ id: result.lastInsertRowid });
});

app.put('/api/recipes/:id', (req, res) => {
  const { title, description, ingredients, instructions, category, prep_time, cook_time, servings } = req.body;
  const existing = db.prepare('SELECT id FROM recipes WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Recipe not found' });

  db.prepare(
    `UPDATE recipes SET title=?, description=?, ingredients=?, instructions=?, category=?,
     prep_time=?, cook_time=?, servings=?, updated_at=CURRENT_TIMESTAMP WHERE id=?`
  ).run(title, n(description), ingredients, instructions, category, n(prep_time), n(cook_time), n(servings), req.params.id);
  res.json({ success: true });
});

app.delete('/api/recipes/:id', (req, res) => {
  const result = db.prepare('DELETE FROM recipes WHERE id = ?').run(req.params.id);
  if (!result.changes) return res.status(404).json({ error: 'Recipe not found' });
  res.json({ success: true });
});

// --- Comments ---

app.post('/api/recipes/:id/comments', (req, res) => {
  const { author, content } = req.body;
  if (!content) return res.status(400).json({ error: 'content is required' });
  const recipe = db.prepare('SELECT id FROM recipes WHERE id = ?').get(req.params.id);
  if (!recipe) return res.status(404).json({ error: 'Recipe not found' });

  const result = db.prepare(
    'INSERT INTO comments (recipe_id, author, content) VALUES (?, ?, ?)'
  ).run(req.params.id, author || 'Anonymous', content);
  res.status(201).json({ id: result.lastInsertRowid });
});

app.delete('/api/comments/:id', (req, res) => {
  const result = db.prepare('DELETE FROM comments WHERE id = ?').run(req.params.id);
  if (!result.changes) return res.status(404).json({ error: 'Comment not found' });
  res.json({ success: true });
});

// --- Categories ---

app.get('/api/categories', (req, res) => {
  const rows = db.prepare('SELECT DISTINCT category FROM recipes ORDER BY category').all();
  res.json(rows.map(r => r.category));
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
