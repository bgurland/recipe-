import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import RecipeList from './pages/RecipeList';
import RecipeDetail from './pages/RecipeDetail';
import RecipeForm from './pages/RecipeForm';

export default function App() {
  return (
    <>
      <nav className="navbar">
        <div className="container">
          <Link to="/"><h1><span>🍳</span> Recipe Box</h1></Link>
          <Link to="/recipes/new" className="btn">+ New Recipe</Link>
        </div>
      </nav>
      <div className="container">
        <Routes>
          <Route path="/" element={<RecipeList />} />
          <Route path="/recipes/new" element={<RecipeForm />} />
          <Route path="/recipes/:id" element={<RecipeDetail />} />
          <Route path="/recipes/:id/edit" element={<RecipeForm />} />
        </Routes>
      </div>
    </>
  );
}
