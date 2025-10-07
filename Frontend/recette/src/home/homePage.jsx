// jsx
// Original code commented out for reference
/*
import { useState, useEffect } from 'react';
[... original code ...]
*/
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
const HomePage = () => {
    // State management with loading states and error handling
    const [recipes, setRecipes] = useState([]);
    const [categories, setCategories] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [filteredRecipes, setFilteredRecipes] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [sortBy, setSortBy] = useState('newest'); // New state for sorting
    const [viewMode, setViewMode] = useState('grid'); // New state for view mode
    const recipesPerPage = 6;
    const userId = localStorage.getItem('userId');
    // Enhanced data fetching with better error handling
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const [recipesResponse, categoriesResponse] = await Promise.all([
                    axios.get('http://localhost:3000/recette'),
                    axios.get('http://localhost:3000/categorie')
                ]);

                // Sort recipes by date initially
                const sortedRecipes = recipesResponse.data.sort((a, b) =>
                    new Date(b.createdAt) - new Date(a.createdAt)
                );

                setRecipes(sortedRecipes);
                setFilteredRecipes(sortedRecipes);
                setCategories(categoriesResponse.data);
            } catch (err) {
                setError('Failed to load data. Please try again later.');
                console.error('Error fetching data:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);
    // Enhanced filtering with sorting functionality
    useEffect(() => {
        let filtered = recipes.filter(recipe => {
            const matchesSearch = recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                recipe.description?.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = selectedCategory === '' || recipe.categorieId === selectedCategory;
            return matchesSearch && matchesCategory;
        });
        // Apply sorting
        switch (sortBy) {
            case 'newest':
                filtered = filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                break;
            case 'oldest':
                filtered = filtered.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
                break;
            case 'name':
                filtered = filtered.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'prepTime':
                filtered = filtered.sort((a, b) => a.tempsPreparation - b.tempsPreparation);
                break;
            default:
                break;
        }
        setFilteredRecipes(filtered);
        setCurrentPage(1);
    }, [searchTerm, selectedCategory, recipes, sortBy]);
    // Pagination calculations
    const totalPages = Math.ceil(filteredRecipes.length / recipesPerPage);
    const startIndex = (currentPage - 1) * recipesPerPage;
    const endIndex = startIndex + recipesPerPage;
    const currentRecipes = filteredRecipes.slice(startIndex, endIndex);
    // Enhanced handlers
    const handleCategoryClick = (categoryId) => {
        setSelectedCategory(selectedCategory === categoryId ? '' : categoryId);
    };
    const handlePageChange = (page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    const handleSortChange = (value) => {
        setSortBy(value);
    };
    const handleViewModeChange = (mode) => {
        setViewMode(mode);
    };
    // Loading and error states
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-red-50">
                <div className="animate-pulse text-xl text-orange-600">Loading delicious recipes...</div>
            </div>
        );
    }
    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-red-50">
                <div className="text-xl text-red-500">{error}</div>
            </div>
        );
    }
    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
            <Navbar />

            {/* Enhanced Hero Section */}
            <section className="bg-gradient-to-r from-orange-400 to-red-500 text-white py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-black opacity-10"></div>
                <div className="container mx-auto px-4 text-center relative z-10">
                    <h1 className="text-5xl font-bold mb-4 animate-fade-in">
                        Discover & Share Amazing Recipes
                    </h1>
                    <p className="text-xl mb-8 animate-fade-in-delay">
                        Join our community of food lovers and share your culinary masterpieces
                    </p>
                    <div className="max-w-md mx-auto mb-8">
                        <input
                            type="text"
                            placeholder="Search recipes..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-6 py-4 rounded-full border-2 border-white bg-white/90 text-gray-800 placeholder-gray-500 focus:border-orange-300 focus:outline-none transition-all duration-300 shadow-lg"
                        />
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            to="/login"
                            className="bg-white text-orange-500 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition duration-300 transform hover:scale-105 shadow-lg"
                        >
                            Browse Recipes
                        </Link>
                        <Link
                            to={userId ? "/create-recipe" : "/register"}
                            className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-orange-500 transition duration-300 transform hover:scale-105 shadow-lg"
                        >
                            Share Your Recipe
                        </Link>
                    </div>
                </div>
            </section>
            {/* Enhanced Categories Section with Animation */}
            <section className="py-12 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
                        Recipe Categories
                    </h2>
                    <div className="flex flex-wrap justify-center gap-4 mb-4">
                        <button
                            onClick={() => setSelectedCategory('')}
                            className={`px-6 py-3 rounded-full font-semibold cursor-pointer transition duration-300 transform hover:scale-105 ${selectedCategory === ''
                                ? 'bg-orange-500 text-white shadow-lg'
                                : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                                }`}
                        >
                            All Categories
                        </button>
                        {categories.map((category) => (
                            <button
                                key={category._id}
                                onClick={() => handleCategoryClick(category._id)}
                                className={`px-6 py-3 rounded-full font-semibold cursor-pointer transition duration-300 transform hover:scale-105 ${selectedCategory === category._id
                                    ? 'bg-orange-500 text-white shadow-lg'
                                    : 'bg-orange-100 text-orange-800 hover:bg-orange-200'
                                    }`}
                            >
                                {category.name}
                            </button>
                        ))}
                    </div>
                </div>
            </section>
            {/* Enhanced Recipe Display Section */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-3xl font-bold text-gray-800">
                            {selectedCategory
                                ? `${categories.find(cat => cat._id === selectedCategory)?.name} Recipes`
                                : 'Featured Recipes'
                            }
                        </h2>
                        <div className="flex gap-4">
                            <select
                                value={sortBy}
                                onChange={(e) => handleSortChange(e.target.value)}
                                className="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                            >
                                <option value="newest">Newest First</option>
                                <option value="oldest">Oldest First</option>
                                <option value="name">Name A-Z</option>
                                <option value="prepTime">Preparation Time</option>
                            </select>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => handleViewModeChange('grid')}
                                    className={`p-2 rounded ${viewMode === 'grid' ? 'bg-orange-500 text-white' : 'bg-gray-200'}`}
                                >
                                    Grid
                                </button>
                                <button
                                    onClick={() => handleViewModeChange('list')}
                                    className={`p-2 rounded ${viewMode === 'list' ? 'bg-orange-500 text-white' : 'bg-gray-200'}`}
                                >
                                    List
                                </button>
                            </div>
                        </div>
                    </div>
                    {/* Recipe Grid/List View */}
                    <div className={viewMode === 'grid'
                        ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                        : "flex flex-col gap-4"
                    }>
                        {currentRecipes.map((recipe) => (
                            <div key={recipe._id}
                                className={`bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300 transform hover:scale-105 ${viewMode === 'list' ? 'flex' : ''
                                    }`}
                            >
                                {recipe.image && (
                                    <img
                                        src={recipe.image}
                                        alt={recipe.name}
                                        className={`object-cover ${viewMode === 'list'
                                            ? 'w-48 h-48'
                                            : 'w-full h-48'
                                            }`}
                                    />
                                )}
                                <div className="p-6 flex-1">
                                    <h3 className="text-xl font-bold mb-2 text-gray-800">{recipe.name}</h3>
                                    <p className="text-gray-600 mb-4">{recipe.description || 'No description available'}</p>
                                    <div className="flex justify-between text-sm text-gray-500 mb-4">
                                        <span>Prep: {recipe.tempsPreparation} min</span>
                                        <span>Cook: {recipe.tempsCuisson} min</span>
                                    </div>
                                    <Link
                                        to={`/recipe/${recipe._id}`}
                                        className="inline-block w-full bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition duration-300 text-center transform hover:scale-105"
                                    >
                                        View Recipe
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* Enhanced Empty State */}
                    {filteredRecipes.length === 0 && (
                        <div className="text-center py-12">
                            <div className="text-6xl mb-4">🍳</div>
                            <h3 className="text-xl font-medium text-gray-900 mb-2">No recipes found</h3>
                            <p className="text-gray-500 mb-6">Try adjusting your search or filters</p>
                        </div>
                    )}
                    {/* Enhanced Pagination */}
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
            {/* Enhanced Call to Action Section */}
            <section className="py-16 bg-gray-800 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-6">Ready to Share Your Recipe?</h2>
                    <p className="text-xl mb-8 max-w-2xl mx-auto">
                        Join our community of food enthusiasts and share your culinary masterpieces with the world
                    </p>
                    <Link
                        to="/register"
                        className="inline-block bg-orange-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-orange-600 transition duration-300 transform hover:scale-105 shadow-lg"
                    >
                        Get Started Today
                    </Link>
                </div>
            </section>
            <Footer />
        </div>
    );
};

export default HomePage;
