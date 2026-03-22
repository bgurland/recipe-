import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchRecipes, fetchCategories } from '../api';

export default function RecipeList() {
  const navigate = useNavigate();
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const params = {};
    if (search) params.search = search;
    if (category) params.category = category;
    const data = await fetchRecipes(params).catch(() => []);
    setRecipes(data);
    setLoading(false);
  }, [search, category]);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    fetchCategories().then(setCategories).catch(() => {});
  }, []);

  return (
    <div className="page">
      <div className="search-bar">
        <input
          placeholder="Search recipes..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="empty-state"><p>Loading...</p></div>
      ) : recipes.length === 0 ? (
        <div className="empty-state">
          <h3>No recipes yet</h3>
          <p>Click <strong>+ New Recipe</strong> to add your first one!</p>
        </div>
      ) : (
        <div className="recipe-grid">
          {recipes.map(r => (
            <div key={r.id} className="recipe-card" onClick={() => navigate(`/recipes/${r.id}`)}>
              <div className="category-badge">{r.category}</div>
              <h3>{r.title}</h3>
              {r.description && <p>{r.description.slice(0, 90)}{r.description.length > 90 ? '…' : ''}</p>}
              <div className="meta">
                {r.prep_time && <span>Prep: {r.prep_time}m</span>}
                {r.cook_time && <span>Cook: {r.cook_time}m</span>}
                {r.servings && <span>Serves {r.servings}</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
