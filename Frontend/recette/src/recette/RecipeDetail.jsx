import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const RecipeDetail = () => {
    const { id } = useParams();
    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [userRating, setUserRating] = useState(0);
    const [averageRating, setAverageRating] = useState(0);
    const [isFavorite, setIsFavorite] = useState(false);
    const [userId] = useState(localStorage.getItem('userId'));

    useEffect(() => {
        const fetchRecipe = async () => {
            try {
                const response = await axios.get(`http://localhost:3000/recette/${id}`);
                setRecipe(response.data);
            } catch (err) {
                setError('Failed to load recipe. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        const fetchAdditionalData = async () => {
            try {
                const [notationsRes, favoritesRes] = await Promise.all([
                    axios.get('http://localhost:3000/notation'),
                    axios.get('http://localhost:3000/favorite')
                ]);

                const recipeNotations = notationsRes.data.filter(n => n.recetteId === id);
                if (recipeNotations.length > 0) {
                    const avg = recipeNotations.reduce((sum, n) => sum + n.note, 0) / recipeNotations.length;
                    setAverageRating(Math.round(avg * 10) / 10);
                }

                if (userId) {
                    const userNotation = recipeNotations.find(n => n.userId === userId);
                    if (userNotation) {
                        setUserRating(userNotation.note);
                    }

                    const userFavorite = favoritesRes.data.find(f => f.userId === userId && f.recetteId === id);
                    setIsFavorite(!!userFavorite);
                }
            } catch (err) {
                console.error('Failed to load additional data:', err);
            }
        };

        fetchRecipe();
        fetchAdditionalData();
    }, [id, userId]);

    const handleRating = async (rating) => {
        if (!userId) return;
        try {
            await axios.post('http://localhost:3000/notation', {
                userId,
                recetteId: id,
                note: rating
            });
            setUserRating(rating);
            // Refetch average rating
            const notationsRes = await axios.get('http://localhost:3000/notation');
            const recipeNotations = notationsRes.data.filter(n => n.recetteId === id);
            if (recipeNotations.length > 0) {
                const avg = recipeNotations.reduce((sum, n) => sum + n.note, 0) / recipeNotations.length;
                setAverageRating(Math.round(avg * 10) / 10);
            }
        } catch (err) {
            console.error('Failed to submit rating:', err);
        }
    };

    const handleToggleFavorite = async () => {
        if (!userId) return;
        try {
            if (isFavorite) {
                // Find and delete the favorite
                const favoritesRes = await axios.get('http://localhost:3000/favorite');
                const userFavorite = favoritesRes.data.find(f => f.userId === userId && f.recetteId === id);
                if (userFavorite) {
                    await axios.delete(`http://localhost:3000/favorite/${userFavorite._id}`);
                }
            } else {
                await axios.post('http://localhost:3000/favorite', {
                    userId,
                    recetteId: id
                });
            }
            setIsFavorite(!isFavorite);
        } catch (err) {
            console.error('Failed to toggle favorite:', err);
        }
    };

    const renderStars = (rating, interactive = false) => {
        return Array.from({ length: 5 }, (_, i) => (
            <svg
                key={i}
                className={`w-6 h-6 ${interactive && userId ? 'cursor-pointer' : ''} ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
                fill="currentColor"
                viewBox="0 0 20 20"
                onClick={interactive && userId ? () => handleRating(i + 1) : undefined}
            >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
        ));
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-xl">Loading...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-xl text-red-500">{error}</div>
            </div>
        );
    }

    if (!recipe) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-xl">Recipe not found</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="container mx-auto px-4">
                <Link
                    to="/"
                    className="text-orange-500 hover:text-orange-600 mb-4 inline-block"
                >
                    ← Back to Home
                </Link>
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    {recipe.image && (
                        <img
                            src={recipe.image}
                            alt={recipe.name}
                            className="w-full h-64 object-cover"
                        />
                    )}
                    <div className="p-8">
                        <div className="flex justify-between items-start mb-4">
                            <h1 className="text-4xl font-bold text-gray-800">{recipe.name}</h1>
                            {userId && (
                                <button onClick={handleToggleFavorite} className="text-red-500 hover:text-red-600">
                                    <svg className={`w-8 h-8 ${isFavorite ? 'fill-current' : 'stroke-current fill-none'}`} viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                    </svg>
                                </button>
                            )}
                        </div>
                        <p className="text-gray-600 mb-6">{recipe.description}</p>

                        <div className="flex items-center mb-6">
                            <div className="flex items-center mr-4">
                                {renderStars(averageRating)}
                                <span className="ml-2 text-gray-600">({averageRating.toFixed(1)})</span>
                            </div>
                            {userId && (
                                <div className="flex items-center">
                                    <span className="mr-2 text-gray-600">Your rating:</span>
                                    {renderStars(userRating, true)}
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                            <div>
                                <h2 className="text-2xl font-bold mb-4 text-gray-800">Ingredients</h2>
                                <ul className="list-disc list-inside space-y-2">
                                    {recipe.ingredients.map((ingredient, index) => (
                                        <li key={index} className="text-gray-600">{ingredient}</li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold mb-4 text-gray-800">Instructions</h2>
                                <ol className="list-decimal list-inside space-y-2">
                                    {recipe.etapes.map((etape, index) => (
                                        <li key={index} className="text-gray-600">{etape}</li>
                                    ))}
                                </ol>
                            </div>
                        </div>

                        <div className="flex justify-between items-center text-sm text-gray-500">
                            <span>Preparation Time: {recipe.tempsPreparation} minutes</span>
                            <span>Cooking Time: {recipe.tempsCuisson} minutes</span>
                            <span>Category: {recipe.categorieId}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RecipeDetail;
