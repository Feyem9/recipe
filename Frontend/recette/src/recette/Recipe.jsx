import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Recipe = () => {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        tempsPreparation: '',
        tempsCuisson: '',
        categorieId: '',
        ingredients: [''],
        etapes: [''],
        image: '',
        difficulty: '',
        servings: '',
        nutrition: {
            calories: '',
            protein: '',
            carbs: '',
            fat: ''
        },
        dietaryTags: [],
        cuisine: '',
        allergens: []
    });
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [showPreview, setShowPreview] = useState(false);
    const navigate = useNavigate();

    const commonIngredients = [
        'Flour', 'Sugar', 'Salt', 'Butter', 'Eggs', 'Milk', 'Water', 'Oil', 'Onion', 'Garlic',
        'Tomato', 'Potato', 'Carrot', 'Chicken', 'Beef', 'Rice', 'Pasta', 'Cheese', 'Bread', 'Lemon'
    ];

    useEffect(() => {
        const userId = localStorage.getItem('userId');
        if (!userId) {
            navigate('/login');
            return;
        }

        const fetchCategories = async () => {
            try {
                const response = await axios.get('http://localhost:3000/categorie');
                setCategories(response.data);
            } catch (err) {
                setError('Failed to load categories');
            }
        };

        fetchCategories();
    }, [navigate]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleArrayChange = (index, value, field) => {
        const updatedArray = [...formData[field]];
        updatedArray[index] = value;
        setFormData({
            ...formData,
            [field]: updatedArray
        });
    };

    const handleNutritionChange = (field, value) => {
        setFormData({
            ...formData,
            nutrition: {
                ...formData.nutrition,
                [field]: value
            }
        });
    };

    const handleTagChange = (tag, field, checked) => {
        if (checked) {
            setFormData({
                ...formData,
                [field]: [...formData[field], tag]
            });
        } else {
            setFormData({
                ...formData,
                [field]: formData[field].filter(t => t !== tag)
            });
        }
    };

    const addArrayItem = (field) => {
        setFormData({
            ...formData,
            [field]: [...formData[field], '']
        });
    };

    const removeArrayItem = (index, field) => {
        const updatedArray = formData[field].filter((_, i) => i !== index);
        setFormData({
            ...formData,
            [field]: updatedArray
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        const userId = localStorage.getItem('userId');
        if (!userId) {
            navigate('/login');
            return;
        }

        // Filter out empty ingredients and etapes
        const filteredIngredients = formData.ingredients.filter(ing => ing.trim() !== '');
        const filteredEtapes = formData.etapes.filter(etape => etape.trim() !== '');

        if (filteredIngredients.length === 0 || filteredEtapes.length === 0) {
            setError('Please add at least one ingredient and one step');
            setLoading(false);
            return;
        }

        const recipeData = {
            ...formData,
            tempsPreparation: parseInt(formData.tempsPreparation),
            tempsCuisson: parseInt(formData.tempsCuisson),
            servings: formData.servings ? parseInt(formData.servings) : undefined,
            nutrition: {
                calories: formData.nutrition.calories ? parseFloat(formData.nutrition.calories) : undefined,
                protein: formData.nutrition.protein ? parseFloat(formData.nutrition.protein) : undefined,
                carbs: formData.nutrition.carbs ? parseFloat(formData.nutrition.carbs) : undefined,
                fat: formData.nutrition.fat ? parseFloat(formData.nutrition.fat) : undefined,
            },
            ingredients: filteredIngredients,
            etapes: filteredEtapes,
            createdBy: userId
        };

        try {
            await axios.post('http://localhost:3000/recette', recipeData);
            setSuccess('Recipe created successfully!');
            setTimeout(() => {
                navigate('/');
            }, 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create recipe');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
            <Navbar />
            <div className="py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white shadow-xl rounded-xl p-8">
                        <div className="text-center mb-8">
                            <h2 className="text-4xl font-bold text-gray-900 mb-2">Create New Recipe</h2>
                            <p className="text-gray-600">Share your delicious recipe with the community</p>
                        </div>

                        {error && (
                            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
                                {error}
                            </div>
                        )}
                        {success && (
                            <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700 rounded-lg">
                                {success}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Recipe Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                        required
                                        placeholder="Enter recipe name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                                    <select
                                        name="categorieId"
                                        value={formData.categorieId}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                        required
                                    >
                                        <option value="">Select a category</option>
                                        {categories.map((category) => (
                                            <option key={category._id} value={category._id}>
                                                {category.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    rows="4"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                    placeholder="Describe your recipe..."
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Preparation Time (minutes) *</label>
                                    <input
                                        type="number"
                                        name="tempsPreparation"
                                        value={formData.tempsPreparation}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                        required
                                        min="0"
                                        placeholder="30"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Cooking Time (minutes) *</label>
                                    <input
                                        type="number"
                                        name="tempsCuisson"
                                        value={formData.tempsCuisson}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                        required
                                        min="0"
                                        placeholder="45"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty</label>
                                    <select
                                        name="difficulty"
                                        value={formData.difficulty}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                    >
                                        <option value="">Select difficulty</option>
                                        <option value="Easy">Easy</option>
                                        <option value="Medium">Medium</option>
                                        <option value="Hard">Hard</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Servings</label>
                                    <input
                                        type="number"
                                        name="servings"
                                        value={formData.servings}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                        min="1"
                                        placeholder="4"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Cuisine</label>
                                    <input
                                        type="text"
                                        name="cuisine"
                                        value={formData.cuisine}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                        placeholder="Italian"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Nutritional Information (per serving)</label>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <input
                                        type="number"
                                        placeholder="Calories"
                                        value={formData.nutrition.calories}
                                        onChange={(e) => handleNutritionChange('calories', e.target.value)}
                                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        min="0"
                                    />
                                    <input
                                        type="number"
                                        placeholder="Protein (g)"
                                        value={formData.nutrition.protein}
                                        onChange={(e) => handleNutritionChange('protein', e.target.value)}
                                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        min="0"
                                    />
                                    <input
                                        type="number"
                                        placeholder="Carbs (g)"
                                        value={formData.nutrition.carbs}
                                        onChange={(e) => handleNutritionChange('carbs', e.target.value)}
                                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        min="0"
                                    />
                                    <input
                                        type="number"
                                        placeholder="Fat (g)"
                                        value={formData.nutrition.fat}
                                        onChange={(e) => handleNutritionChange('fat', e.target.value)}
                                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        min="0"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Dietary Tags</label>
                                <div className="flex flex-wrap gap-2">
                                    {['Vegan', 'Vegetarian', 'Gluten-Free', 'Dairy-Free', 'Low-Carb', 'Keto'].map(tag => (
                                        <label key={tag} className="flex items-center">
                                            <input
                                                type="checkbox"
                                                checked={formData.dietaryTags.includes(tag)}
                                                onChange={(e) => handleTagChange(tag, 'dietaryTags', e.target.checked)}
                                                className="mr-2"
                                            />
                                            {tag}
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Allergens</label>
                                <div className="flex flex-wrap gap-2">
                                    {['Nuts', 'Dairy', 'Eggs', 'Soy', 'Wheat', 'Shellfish'].map(allergen => (
                                        <label key={allergen} className="flex items-center">
                                            <input
                                                type="checkbox"
                                                checked={formData.allergens.includes(allergen)}
                                                onChange={(e) => handleTagChange(allergen, 'allergens', e.target.checked)}
                                                className="mr-2"
                                            />
                                            {allergen}
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Ingredients *</label>
                                {formData.ingredients.map((ingredient, index) => (
                                    <div key={index} className="flex gap-2 mb-2">
                                        <input
                                            type="text"
                                            value={ingredient}
                                            onChange={(e) => handleArrayChange(index, e.target.value, 'ingredients')}
                                            list="ingredients-list"
                                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                            placeholder={`Ingredient ${index + 1}`}
                                        />
                                        {formData.ingredients.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeArrayItem(index, 'ingredients')}
                                                className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition duration-200"
                                            >
                                                Remove
                                            </button>
                                        )}
                                    </div>
                                ))}
                                <button
                                    type="button"
                                    onClick={() => addArrayItem('ingredients')}
                                    className="mt-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition duration-200"
                                >
                                    Add Ingredient
                                </button>
                                <datalist id="ingredients-list">
                                    {commonIngredients.map(ing => (
                                        <option key={ing} value={ing} />
                                    ))}
                                </datalist>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Steps *</label>
                                {formData.etapes.map((etape, index) => (
                                    <div key={index} className="flex gap-2 mb-2">
                                        <textarea
                                            value={etape}
                                            onChange={(e) => handleArrayChange(index, e.target.value, 'etapes')}
                                            rows="2"
                                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                            placeholder={`Step ${index + 1}`}
                                        />
                                        {formData.etapes.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeArrayItem(index, 'etapes')}
                                                className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition duration-200 self-start"
                                            >
                                                Remove
                                            </button>
                                        )}
                                    </div>
                                ))}
                                <button
                                    type="button"
                                    onClick={() => addArrayItem('etapes')}
                                    className="mt-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition duration-200"
                                >
                                    Add Step
                                </button>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Recipe Image URL</label>
                                <input
                                    type="url"
                                    name="image"
                                    value={formData.image}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                    placeholder="https://example.com/image.jpg"
                                />
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 pt-6">
                                <button
                                    type="button"
                                    onClick={() => setShowPreview(true)}
                                    className="flex-1 bg-blue-500 text-white py-3 px-6 rounded-lg hover:bg-blue-600 transition-all duration-200 transform hover:scale-105 shadow-lg"
                                >
                                    <svg className="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                    Preview Recipe
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-3 px-6 rounded-lg hover:from-green-600 hover:to-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 shadow-lg"
                                >
                                    {loading ? (
                                        <>
                                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Creating Recipe...
                                        </>
                                    ) : (
                                        <>
                                            <svg className="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                            </svg>
                                            Create Recipe
                                        </>
                                    )}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => navigate('/')}
                                    className="flex-1 bg-gray-500 text-white py-3 px-6 rounded-lg hover:bg-gray-600 transition-all duration-200 transform hover:scale-105 shadow-lg"
                                >
                                    <svg className="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                    </svg>
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            {showPreview && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white p-8 rounded-lg max-w-2xl w-full max-h-screen overflow-y-auto">
                        <h2 className="text-2xl font-bold mb-4">{formData.name || 'Recipe Title'}</h2>
                        <p className="text-gray-600 mb-4">{formData.description}</p>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <p><strong>Prep Time:</strong> {formData.tempsPreparation} min</p>
                            <p><strong>Cook Time:</strong> {formData.tempsCuisson} min</p>
                            <p><strong>Difficulty:</strong> {formData.difficulty || 'N/A'}</p>
                            <p><strong>Servings:</strong> {formData.servings || 'N/A'}</p>
                            <p><strong>Cuisine:</strong> {formData.cuisine || 'N/A'}</p>
                        </div>
                        {formData.nutrition.calories && (
                            <div className="mb-4">
                                <h3 className="font-bold">Nutrition (per serving):</h3>
                                <p>Calories: {formData.nutrition.calories}, Protein: {formData.nutrition.protein}g, Carbs: {formData.nutrition.carbs}g, Fat: {formData.nutrition.fat}g</p>
                            </div>
                        )}
                        <div className="mb-4">
                            <h3 className="font-bold">Ingredients:</h3>
                            <ul className="list-disc list-inside">
                                {formData.ingredients.filter(i => i.trim()).map((ing, idx) => <li key={idx}>{ing}</li>)}
                            </ul>
                        </div>
                        <div className="mb-4">
                            <h3 className="font-bold">Steps:</h3>
                            <ol className="list-decimal list-inside">
                                {formData.etapes.filter(s => s.trim()).map((step, idx) => <li key={idx}>{step}</li>)}
                            </ol>
                        </div>
                        {formData.dietaryTags.length > 0 && (
                            <div className="mb-4">
                                <h3 className="font-bold">Dietary Tags:</h3>
                                <p>{formData.dietaryTags.join(', ')}</p>
                            </div>
                        )}
                        {formData.allergens.length > 0 && (
                            <div className="mb-4">
                                <h3 className="font-bold">Allergens:</h3>
                                <p>{formData.allergens.join(', ')}</p>
                            </div>
                        )}
                        <button
                            onClick={() => setShowPreview(false)}
                            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
};

export default Recipe;