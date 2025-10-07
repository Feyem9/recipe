import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const HomePage = () => {
    const [recipes, setRecipes] = useState([]);
    const [categories, setCategories] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [filteredRecipes, setFilteredRecipes] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const recipesPerPage = 6;
    const userId = localStorage.getItem('userId');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [recipesResponse, categoriesResponse] = await Promise.all([
                    axios.get('http://localhost:3000/recette'),
                    axios.get('http://localhost:3000/categorie')
                ]);
                setRecipes(recipesResponse.data);
                setFilteredRecipes(recipesResponse.data);
                setCategories(categoriesResponse.data);
            } catch (err) {
                setError('Failed to load data. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    useEffect(() => {
        const filtered = recipes.filter(recipe => {
            const matchesSearch = recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                recipe.description?.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = selectedCategory === '' || recipe.categorieId === selectedCategory;
            return matchesSearch && matchesCategory;
        });
        setFilteredRecipes(filtered);
        setCurrentPage(1); // Reset to first page when filters change
    }, [searchTerm, selectedCategory, recipes]);

    // Pagination calculations
    const totalPages = Math.ceil(filteredRecipes.length / recipesPerPage);
    const startIndex = (currentPage - 1) * recipesPerPage;
    const endIndex = startIndex + recipesPerPage;
    const currentRecipes = filteredRecipes.slice(startIndex, endIndex);

    const handleCategoryClick = (categoryId) => {
        setSelectedCategory(selectedCategory === categoryId ? '' : categoryId);
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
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

    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
            <Navbar />
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-orange-400 to-red-500 text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl font-bold mb-4">Share Your Favorite Recipes</h1>
                    <p className="text-xl mb-8">Discover delicious recipes from our community or share your own culinary creations</p>
                    <div className="max-w-md mx-auto mb-8">
                        <input
                            type="text"
                            placeholder="Search recipes..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-4 py-3 rounded-full border-2 border-white bg-white text-gray-800 placeholder-gray-500 focus:border-orange-300 focus:outline-none"
                        />
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            to="/login"
                            className="bg-white text-orange-500 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition duration-300"
                        >
                            Browse Recipes
                        </Link>
                        <Link
                            to={userId ? "/create-recipe" : "/register"}
                            className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-orange-500 transition duration-300"
                        >
                            Share Your Recipe
                        </Link>
                    </div>
                </div>
            </section>


            {/* Categories Section */}
            <section className="py-12 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Recipe Categories</h2>
                    <div className="flex flex-wrap justify-center gap-4 mb-4">
                        <div
                            onClick={() => setSelectedCategory('')}
                            className={`px-4 py-2 rounded-full font-semibold cursor-pointer transition duration-300 ${selectedCategory === ''
                                ? 'bg-orange-500 text-white'
                                : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                                }`}
                        >
                            All Categories
                        </div>
                        {categories.map((category) => (
                            <div
                                key={category._id}
                                onClick={() => handleCategoryClick(category._id)}
                                className={`px-4 py-2 rounded-full font-semibold cursor-pointer transition duration-300 ${selectedCategory === category._id
                                    ? 'bg-orange-500 text-white'
                                    : 'bg-orange-100 text-orange-800 hover:bg-orange-200'
                                    }`}
                            >
                                {category.name}
                            </div>
                        ))}
                    </div>
                    {selectedCategory && (
                        <div className="text-center">
                            <p className="text-gray-600">Showing recipes in: <span className="font-semibold text-orange-600">{categories.find(cat => cat._id === selectedCategory)?.name || selectedCategory}</span></p>
                        </div>
                    )}
                </div>
            </section>

            {/* Featured Recipes Section */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Featured Recipes</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {currentRecipes.map((recipe) => (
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
                                        className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition duration-300"
                                    >
                                        View Recipe
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                    {filteredRecipes.length === 0 && (
                        <div className="text-center text-gray-500 mt-8">
                            No recipes found. Try a different search term or category.
                        </div>
                    )}

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="flex justify-center mt-12">
                            <div className="flex space-x-2">
                                <button
                                    onClick={() => handlePageChange(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    className="px-4 py-2 bg-orange-500 text-white rounded disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-orange-600 transition duration-300"
                                >
                                    Previous
                                </button>

                                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                    <button
                                        key={page}
                                        onClick={() => handlePageChange(page)}
                                        className={`px-4 py-2 rounded transition duration-300 ${currentPage === page
                                            ? 'bg-orange-500 text-white'
                                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                            }`}
                                    >
                                        {page}
                                    </button>
                                ))}

                                <button
                                    onClick={() => handlePageChange(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                    className="px-4 py-2 bg-orange-500 text-white rounded disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-orange-600 transition duration-300"
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    )}

                    {filteredRecipes.length > 0 && (
                        <div className="text-center mt-8 text-gray-600">
                            Showing {startIndex + 1}-{Math.min(endIndex, filteredRecipes.length)} of {filteredRecipes.length} recipes
                        </div>
                    )}
                </div>
            </section>

            {/* Call to Action Section */}
            <section className="py-12 bg-gray-800 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-4">Ready to Share Your Recipe?</h2>
                    <p className="text-xl mb-8">Join our community and share your favorite recipes with the world</p>
                    <Link
                        to="/register"
                        className="bg-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600 transition duration-300"
                    >
                        Get Started
                    </Link>
                </div>
            </section>
            <Footer />
        </div>
    );
};

export default HomePage;
