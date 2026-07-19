import { useState } from 'react';
import { Link } from 'react-router-dom';
import RecipeCard from '../components/RecipeCard';
import { useRecipes } from '../context/RecipeContext';

export default function HomePage({ title, filterFavorites = false }) {
  const { items, deleteItem, toggleFavorite } = useRecipes();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  // 1. Filter by Favorites
  let displayItems = filterFavorites 
    ? items.filter(item => item.isFavorite) 
    : items;

  // 2. Filter by Search
  displayItems = displayItems.filter(item =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 3. Filter by Category Dropdown
  if (categoryFilter !== 'All') {
    displayItems = displayItems.filter(item => item.category === categoryFilter);
  }

  // 4. Sort
  if (sortBy === 'az') {
    displayItems = [...displayItems].sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortBy === 'za') {
    displayItems = [...displayItems].sort((a, b) => b.title.localeCompare(a.title));
  }
  // 'newest' is default order from API

  // Get unique categories for the dropdown
  const categories = ['All', ...new Set(items.map(item => item.category))];

  return (
    <div>
      <div className="page-header">
        <h2>{title}</h2>
        {!filterFavorites && (
          <Link to="/add" className="btn-primary">+ Add New Recipe</Link>
        )}
      </div>
      
      <div className="filters-container">
        <input 
          type="text" 
          placeholder="Search recipes..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="filter-select">
          {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="filter-select">
          <option value="newest">Newest First</option>
          <option value="az">Name (A-Z)</option>
          <option value="za">Name (Z-A)</option>
        </select>
      </div>

      <div className="recipe-grid">
        {displayItems.map(item => (
          <RecipeCard key={item.id} recipe={item} />
        ))}
      </div>
      
      {displayItems.length === 0 && (
        <div className="empty-state">
          {searchTerm || categoryFilter !== 'All' ? (
            <p>No recipes match your filters.</p>
          ) : filterFavorites ? (
            <p>No favorite recipes yet. Click the heart on a recipe!</p>
          ) : (
            <p>No recipes yet. <Link to="/add">Add one!</Link></p>
          )}
        </div>
      )}
    </div>
  );
}