import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Favorite = () => {
    const [favorites, setFavorites] = useState([]);
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const userId = localStorage.getItem('userId');
        if (!userId) {
            navigate('/login');
            return;
        }

        const fetchFavorites = async () => {
            try {
                // Fetch all favorites and filter by userId
                const favoritesResponse = await axios.get('http://localhost:3000/favorite');
                const userFavorites = favoritesResponse.data.filter(fav => fav.userId === userId);

                // Get recipe details for each favorite
                const recipePromises = userFavorites.map(fav =>
                    axios.get(`http://localhost:3000/recette/${fav.recetteId}`)
                );

                const recipeResponses = await Promise.all(recipePromises);
                const favoriteRecipes = recipeResponses.map((response, index) => ({
                    ...response.data,
                    favoriteId: userFavorites[index]._id
                }));

                setFavorites(userFavorites);
                setRecipes(favoriteRecipes);
            } catch (err) {
                setError('Failed to load favorites');
            } finally {
                setLoading(false);
            }
        };

        fetchFavorites();
    }, [navigate]);


    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50">
                <Navbar />
                <div className="flex items-center justify-center py-20">
                    <div className="text-xl">Loading...</div>
                </div>
                <Footer />
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50">
                <Navbar />
                <div className="flex items-center justify-center py-20">
                    <div className="text-xl text-red-500">{error}</div>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50">
            <Navbar />
            <div className="py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-8">
                        <h2 className="text-4xl font-bold text-gray-900 mb-2">My Favorite Recipes</h2>
                        <p className="text-gray-600">Recipes you've marked as favorites</p>
                    </div>

                    {recipes.length === 0 ? (
                        <div className="text-center py-12">
                            <svg className="mx-auto h-24 w-24 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                            <h3 className="text-xl font-medium text-gray-900 mb-2">No favorites yet</h3>
                            <p className="text-gray-500 mb-6">Start exploring recipes and add them to your favorites!</p>
                            <Link
                                to="/"
                                className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition duration-200"
                            >
                                Browse Recipes
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {recipes.map((recipe) => (
                                <div key={recipe._id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
                                    {recipe.image && (
                                        <img
                                            src={recipe.image}
                                            alt={recipe.name}
                                            className="w-full h-48 object-cover"
                                        />
                                    )}
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold mb-2 text-gray-800">{recipe.name}</h3>
                                        <p className="text-gray-600 mb-4">{recipe.description || 'No description available'}</p>
                                        <div className="flex justify-between text-sm text-gray-500 mb-4">
                                            <span>Prep: {recipe.tempsPreparation} min</span>
                                            <span>Cook: {recipe.tempsCuisson} min</span>
                                        </div>
                                        <Link
                                            to={`/recipe/${recipe._id}`}
                                            className="block w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition duration-300 text-center"
                                        >
                                            View Recipe
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Favorite;