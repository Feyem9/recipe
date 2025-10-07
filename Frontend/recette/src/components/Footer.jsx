const Footer = () => {
    return (
        <footer className="bg-gray-800 text-white py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <p className="text-gray-400">
                        © 2025 Recette. All rights reserved.
                    </p>
                    <div className="mt-4 flex justify-center space-x-6">
                        <a href="#" className="text-gray-400 hover:text-white transition duration-200">
                            Privacy Policy
                        </a>
                        <a href="#" className="text-gray-400 hover:text-white transition duration-200">
                            Terms of Service
                        </a>
                        <a href="#" className="text-gray-400 hover:text-white transition duration-200">
                            Contact
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;