import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Register from './auth/Register';
import Login from './auth/Login';
import Profile from './auth/Profile';
import HomePage from './home/homePage';
import RecipeDetail from './recette/RecipeDetail';
import Recipe from './recette/Recipe';
import Categorie from './categorie/Categorie';
import Favorite from './favorite/Favorite';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/create-recipe" element={<Recipe />} />
          <Route path="/create-category" element={<Categorie />} />
          <Route path="/favorites" element={<Favorite />} />
          <Route path="/recipe/:id" element={<RecipeDetail />} />
          <Route path="/" element={<HomePage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
