import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { fetchRecipe, createRecipe, updateRecipe } from '../api';

const CATEGORIES = ['General', 'Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack', 'Soup', 'Salad', 'Drink', 'Vegetarian', 'Vegan'];

const EMPTY = {
  title: '', description: '', ingredients: '', instructions: '',
  category: 'General', prep_time: '', cook_time: '', servings: '',
};

export default function RecipeForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEditing) {
      fetchRecipe(id).then(r => {
        setForm({
          title: r.title || '',
          description: r.description || '',
          ingredients: r.ingredients || '',
          instructions: r.instructions || '',
          category: r.category || 'General',
          prep_time: r.prep_time || '',
          cook_time: r.cook_time || '',
          servings: r.servings || '',
        });
      }).catch(() => setError('Failed to load recipe.'));
    }
  }, [id, isEditing]);

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.title.trim()) { setError('Title is required.'); return; }
    if (!form.ingredients.trim()) { setError('Ingredients are required.'); return; }
    if (!form.instructions.trim()) { setError('Instructions are required.'); return; }

    const payload = {
      ...form,
      prep_time: form.prep_time ? parseInt(form.prep_time) : null,
      cook_time: form.cook_time ? parseInt(form.cook_time) : null,
      servings: form.servings ? parseInt(form.servings) : null,
    };

    setSaving(true);
    try {
      if (isEditing) {
        await updateRecipe(id, payload);
        navigate(`/recipes/${id}`);
      } else {
        const { id: newId } = await createRecipe(payload);
        navigate(`/recipes/${newId}`);
      }
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <div className="page">
      <Link to={isEditing ? `/recipes/${id}` : '/'} className="back-link">← Back</Link>
      <div className="card">
        <h2 style={{ marginBottom: '1.5rem', fontSize: '1.4rem' }}>
          {isEditing ? 'Edit Recipe' : 'New Recipe'}
        </h2>
        {error && <div className="error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title *</label>
            <input value={form.title} onChange={set('title')} placeholder="e.g. Grandma's Spaghetti" />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea value={form.description} onChange={set('description')} placeholder="A short description..." style={{ minHeight: 70 }} />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <select value={form.category} onChange={set('category')}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Prep time (min)</label>
              <input type="number" min="0" value={form.prep_time} onChange={set('prep_time')} placeholder="15" />
            </div>
            <div className="form-group">
              <label>Cook time (min)</label>
              <input type="number" min="0" value={form.cook_time} onChange={set('cook_time')} placeholder="30" />
            </div>
            <div className="form-group">
              <label>Servings</label>
              <input type="number" min="0" value={form.servings} onChange={set('servings')} placeholder="4" />
            </div>
          </div>

          <div className="form-group">
            <label>Ingredients * <span style={{ color: '#999', fontWeight: 400 }}>(one per line)</span></label>
            <textarea
              value={form.ingredients}
              onChange={set('ingredients')}
              placeholder={"2 cups flour\n1 egg\n1/2 cup milk"}
              style={{ minHeight: 140 }}
            />
          </div>

          <div className="form-group">
            <label>Instructions *</label>
            <textarea
              value={form.instructions}
              onChange={set('instructions')}
              placeholder={"Step 1: ...\nStep 2: ..."}
              style={{ minHeight: 180 }}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.8rem' }}>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving…' : isEditing ? 'Save Changes' : 'Create Recipe'}
            </button>
            <Link to={isEditing ? `/recipes/${id}` : '/'} className="btn btn-secondary">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
