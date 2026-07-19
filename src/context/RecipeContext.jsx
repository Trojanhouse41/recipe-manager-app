import { createContext, useState, useEffect, useContext } from 'react';

const RecipeContext = createContext();

export function RecipeProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ message: '', visible: false, type: 'success' });

  useEffect(() => {
    fetch('http://localhost:5000/recipes')
      .then(res => res.json())
      .then(data => {
        setItems(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching recipes:', err);
        setLoading(false);
      });
  }, []);

  // Toast Helper
  const showToast = (message, type = 'success') => {
    setToast({ message, visible: true, type });
    setTimeout(() => setToast({ message: '', visible: false, type: 'success' }), 3000);
  };

  const addItem = async (newItem) => {
    const itemToSave = { ...newItem, isFavorite: false };
    const res = await fetch('http://localhost:5000/recipes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(itemToSave)
    });
    const savedItem = await res.json();
    setItems([...items, savedItem]);
    showToast(`"${savedItem.title}" added successfully!`);
  };
  
  const updateItem = async (id, updatedData) => {
    const res = await fetch(`http://localhost:5000/recipes/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedData)
    });
    const savedItem = await res.json();
    setItems(items.map(item => item.id === id ? savedItem : item));
    showToast(`"${savedItem.title}" updated successfully!`);
  };

  const toggleFavorite = async (id) => {
    const itemToToggle = items.find(item => item.id === id);
    const updatedData = { ...itemToToggle, isFavorite: !itemToToggle.isFavorite };
    
    const res = await fetch(`http://localhost:5000/recipes/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedData)
    });
    const savedItem = await res.json();
    setItems(items.map(item => item.id === id ? savedItem : item));
    showToast(savedItem.isFavorite ? 'Added to favorites ❤️' : 'Removed from favorites');
  };
  
  const deleteItem = async (id) => {
    if (window.confirm('Are you sure you want to delete this recipe?')) {
      await fetch(`http://localhost:5000/recipes/${id}`, { method: 'DELETE' });
      setItems(items.filter(item => item.id !== id));
      showToast('Recipe deleted!', 'error');
    }
  };

  return (
    <RecipeContext.Provider value={{ items, loading, addItem, updateItem, deleteItem, toggleFavorite, toast }}>
      {children}
    </RecipeContext.Provider>
  );
}

export function useRecipes() {
  return useContext(RecipeContext);
}