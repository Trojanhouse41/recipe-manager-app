import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { RecipeProvider } from './context/RecipeContext';
import HomePage from './pages/HomePage';
import FormPage from './pages/FormPage';
import DetailsPage from './pages/DetailsPage';
import Toast from './components/Toast';

function AppContent() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  return (
    <div className="app-container">
      <nav>
        <div className="nav-links">
          <Link to="/" className="nav-logo">🍳 Recipe Manager</Link>
          <div className="nav-menu">
            <Link to="/" className="nav-link">All Recipes</Link>
            <Link to="/favorites" className="nav-link">❤️ Favorites</Link>
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)} 
              className="theme-toggle"
            >
              {isDarkMode ? '☀️ Light' : '🌙 Dark'}
            </button>
          </div>
        </div>
      </nav>
      
      <Routes>
        <Route path="/" element={<HomePage title="My Recipe Collection" />} />
        <Route path="/favorites" element={<HomePage title="My Favorite Recipes" filterFavorites={true} />} />
        <Route path="/add" element={<FormPage />} />
        <Route path="/edit/:id" element={<FormPage isEditing={true} />} />
        <Route path="/recipe/:id" element={<DetailsPage />} />
      </Routes>

      <Toast />
    </div>
  );
}

function App() {
  return (
    <Router>
      <RecipeProvider>
        <AppContent />
      </RecipeProvider>
    </Router>
  );
}

export default App;