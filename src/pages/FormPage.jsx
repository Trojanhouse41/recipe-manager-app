import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import FormInput from '../components/FormInput';
import { useRecipes } from '../context/RecipeContext';

export default function FormPage({ isEditing = false }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { items, addItem, updateItem } = useRecipes();
  
  const existingItem = isEditing ? items.find(item => item.id === id) : null;
  
  const [formData, setFormData] = useState({
    title: existingItem?.title || '',
    category: existingItem?.category || '',
    ingredients: existingItem?.ingredients || '',
    image: existingItem?.image || '',
    prepTime: existingItem?.prepTime || '',
    cookTime: existingItem?.cookTime || '',
    instructions: existingItem?.instructions || ''
  });

  useEffect(() => {
    if (existingItem) {
      setFormData({
        title: existingItem.title,
        category: existingItem.category,
        ingredients: existingItem.ingredients,
        image: existingItem.image || '',
        prepTime: existingItem.prepTime || '',
        cookTime: existingItem.cookTime || '',
        instructions: existingItem.instructions || ''
      });
    } else {
      setFormData({ 
        title: '', category: '', ingredients: '', image: '', prepTime: '', cookTime: '', instructions: '' 
      });
    }
  }, [id, existingItem]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      updateItem(id, formData);
    } else {
      addItem({ ...formData, id: crypto.randomUUID() });
    }
    navigate('/'); 
  };

  return (
    <div className="form-container">
      <h2>{isEditing ? 'Edit Recipe' : 'Add New Recipe'}</h2>
      <form onSubmit={handleSubmit}>
        <FormInput label="Recipe Title" name="title" value={formData.title} onChange={handleChange} required />
        
        <div className="form-row">
          <FormInput label="Category" name="category" value={formData.category} onChange={handleChange} required />
          <FormInput label="Image URL" name="image" value={formData.image} onChange={handleChange} />
        </div>

        <div className="form-row">
          <FormInput label="Prep Time (mins)" name="prepTime" type="number" value={formData.prepTime} onChange={handleChange} />
          <FormInput label="Cook Time (mins)" name="cookTime" type="number" value={formData.cookTime} onChange={handleChange} />
        </div>

        <FormInput label="Ingredients (comma separated)" name="ingredients" value={formData.ingredients} onChange={handleChange} required />
        <FormInput label="Cooking Instructions" name="instructions" value={formData.instructions} onChange={handleChange} isTextarea={true} />
        
        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {isEditing ? 'Update Recipe' : 'Save Recipe'}
          </button>
          <Link to="/" className="btn-secondary">Cancel</Link>
        </div>
      </form>
    </div>
  );
}