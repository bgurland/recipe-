import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { fetchRecipe, deleteRecipe, addComment, deleteComment } from '../api';

function formatDate(str) {
  return new Date(str).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export default function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [commentAuthor, setCommentAuthor] = useState('');
  const [commentContent, setCommentContent] = useState('');
  const [commentError, setCommentError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await fetchRecipe(id);
      setRecipe(data);
    } catch {
      setError('Recipe not found.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Delete this recipe?')) return;
    await deleteRecipe(id);
    navigate('/');
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentContent.trim()) { setCommentError('Comment cannot be empty.'); return; }
    setSubmitting(true);
    setCommentError('');
    try {
      await addComment(id, { author: commentAuthor.trim() || 'Anonymous', content: commentContent.trim() });
      setCommentContent('');
      setCommentAuthor('');
      await load();
    } catch (err) {
      setCommentError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Delete this comment?')) return;
    await deleteComment(commentId);
    await load();
  };

  if (loading) return <div className="page"><p>Loading...</p></div>;
  if (error) return <div className="page"><div className="error">{error}</div></div>;

  const ingredients = recipe.ingredients.split('\n').filter(Boolean);

  return (
    <div className="page">
      <Link to="/" className="back-link">← Back to recipes</Link>

      <div className="detail-header">
        <span className="category-badge">{recipe.category}</span>
        <h2>{recipe.title}</h2>
        <div className="meta">
          {recipe.prep_time && <span>Prep: {recipe.prep_time} min</span>}
          {recipe.cook_time && <span>Cook: {recipe.cook_time} min</span>}
          {recipe.servings && <span>Serves {recipe.servings}</span>}
          <span>Added {formatDate(recipe.created_at)}</span>
        </div>
      </div>

      <div className="detail-actions">
        <Link to={`/recipes/${id}/edit`} className="btn btn-secondary btn-sm">Edit</Link>
        <button onClick={handleDelete} className="btn btn-danger btn-sm">Delete</button>
      </div>

      {recipe.description && (
        <div className="card" style={{ marginBottom: '1rem' }}>
          <p style={{ color: '#555' }}>{recipe.description}</p>
        </div>
      )}

      <div className="card" style={{ marginBottom: '1rem' }}>
        <div className="section-title">Ingredients</div>
        <ul className="ingredients-list">
          {ingredients.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      </div>

      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div className="section-title">Instructions</div>
        <p className="instructions-text">{recipe.instructions}</p>
      </div>

      {/* Comments */}
      <div className="card">
        <div className="section-title">Comments ({recipe.comments.length})</div>
        {recipe.comments.length === 0 ? (
          <p style={{ color: '#999', fontSize: '0.9rem' }}>No comments yet. Be the first!</p>
        ) : (
          recipe.comments.map(c => (
            <div key={c.id} className="comment">
              <button className="delete-btn" onClick={() => handleDeleteComment(c.id)} title="Delete">✕</button>
              <span className="author">{c.author}</span>
              <span className="date">{formatDate(c.created_at)}</span>
              <p className="content">{c.content}</p>
            </div>
          ))
        )}

        <form onSubmit={handleAddComment} style={{ marginTop: '1.2rem', borderTop: '1px solid #f0f0f0', paddingTop: '1.2rem' }}>
          <div className="section-title">Add a comment</div>
          {commentError && <div className="error">{commentError}</div>}
          <div className="form-group">
            <input
              placeholder="Your name (optional)"
              value={commentAuthor}
              onChange={e => setCommentAuthor(e.target.value)}
            />
          </div>
          <div className="form-group">
            <textarea
              placeholder="Share your thoughts, tips, or variations..."
              value={commentContent}
              onChange={e => setCommentContent(e.target.value)}
              style={{ minHeight: 80 }}
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Posting…' : 'Post Comment'}
          </button>
        </form>
      </div>
    </div>
  );
}
