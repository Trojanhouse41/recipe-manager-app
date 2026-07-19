import { useParams, Link, useNavigate } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';

export default function DetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { items, deleteItem, toggleFavorite } = useRecipes();
  
  const recipe = items.find(item => item.id === id);

  if (!recipe) return <div className="empty-state">Recipe not found.</div>;

  const handleDelete = () => {
    deleteItem(id);
    navigate('/');
  };

  return (
    <div className="details-container">
      {recipe.image && <img src={recipe.image} alt={recipe.title} className="details-img" />}
      
      <div className="details-header">
        <h1>{recipe.title}</h1>
        <button 
          onClick={() => toggleFavorite(recipe.id)} 
          className={`heart-btn large ${recipe.isFavorite ? 'active' : ''}`}
        >
          {recipe.isFavorite ? '❤️ Favorite' : '🤍 Add to Favorites'}
        </button>
      </div>

      <div className="details-meta">
        <span className="meta-tag">📂 {recipe.category}</span>
        {recipe.prepTime && <span className="meta-tag">⏱️ Prep: {recipe.prepTime} mins</span>}
        {recipe.cookTime && <span className="meta-tag"> Cook: {recipe.cookTime} mins</span>}
      </div>

      <div className="details-section">
        <h3>Ingredients</h3>
        <p className="ingredients-text">{recipe.ingredients}</p>
      </div>

      <div className="details-section">
        <h3>Instructions</h3>
        <p className="instructions-text">{recipe.instructions || 'No instructions provided.'}</p>
      </div>

      <div className="details-actions">
        <Link to={`/edit/${recipe.id}`} className="btn-primary">Edit Recipe</Link>
        <button onClick={handleDelete} className="btn-danger">Delete Recipe</button>
        <Link to="/" className="btn-secondary">Back to Home</Link>
      </div>
    </div>
  );
}