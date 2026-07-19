import { Link } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';

export default function RecipeCard({ recipe }) {
  const { deleteItem, toggleFavorite } = useRecipes();

  return (
    <div className="recipe-card">
      {recipe.image && (
        <Link to={`/recipe/${recipe.id}`}>
          <img src={recipe.image} alt={recipe.title} className="recipe-img" />
        </Link>
      )}
      <div className="card-header">
        <Link to={`/recipe/${recipe.id}`} className="card-title-link">
          <h3>{recipe.title}</h3>
        </Link>
        <button 
          onClick={() => toggleFavorite(recipe.id)} 
          className={`heart-btn ${recipe.isFavorite ? 'active' : ''}`}
        >
          {recipe.isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
      <p className="category-tag"><strong>Category:</strong> {recipe.category}</p>
      
      {(recipe.prepTime || recipe.cookTime) && (
        <div className="time-info">
          {recipe.prepTime && <span>⏱️ Prep: {recipe.prepTime}m</span>}
          {recipe.cookTime && <span> Cook: {recipe.cookTime}m</span>}
        </div>
      )}

      <div className="recipe-actions">
        <Link to={`/edit/${recipe.id}`} className="btn-secondary">Edit</Link>
        <button onClick={() => deleteItem(recipe.id)} className="btn-danger">Delete</button>
      </div>
    </div>
  );
}