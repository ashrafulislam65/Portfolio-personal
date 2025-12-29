import { useState } from 'react';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="py-4 sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Ashraful</h1>

                {/* Desktop Menu */}
                <nav className="hidden lg:flex items-center space-x-8">
                    <a className="text-sm font-medium text-primary" href="#home">HOME</a>
                    <a className="text-sm font-medium hover:text-primary dark:hover:text-primary" href="#services">SERVICES</a>
                    <a className="text-sm font-medium hover:text-primary dark:hover:text-primary" href="#resume">RESUME</a>
                    <a className="text-sm font-medium hover:text-primary dark:hover:text-primary" href="#projects">PROJECTS</a>
                    <a className="text-sm font-medium hover:text-primary dark:hover:text-primary" href="#contact">CONTACT</a>
                </nav>

                {/* Social Icons (Desktop) */}
                <div className="hidden lg:flex items-center space-x-4">
                    <a className="text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-primary" href="https://www.linkedin.com/in/mdashraful65/" target="_blank" rel="noopener noreferrer">
                        <i className="fab fa-linkedin-in text-lg"></i>
                    </a>
                    <a className="text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-primary" href="https://github.com/ashrafulislam65" target="_blank" rel="noopener noreferrer">
                        <i className="fab fa-github text-lg"></i>
                    </a>
                    <a className="text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-primary" href="mailto:imroser65@gmail.com">
                        <i className="fas fa-envelope text-lg"></i>
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <div className="lg:hidden flex items-center">
                    <button onClick={() => setIsOpen(!isOpen)} className="text-gray-500 hover:text-primary focus:outline-none">
                        <span className="material-icons-outlined text-3xl">{isOpen ? 'close' : 'menu'}</span>
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="lg:hidden absolute top-full left-0 w-full bg-white dark:bg-gray-900 shadow-lg py-4 px-4 flex flex-col space-y-4">
                    <a className="text-sm font-medium hover:text-primary dark:hover:text-primary" href="#home" onClick={() => setIsOpen(false)}>HOME</a>
                    <a className="text-sm font-medium hover:text-primary dark:hover:text-primary" href="#services" onClick={() => setIsOpen(false)}>SERVICES</a>
                    <a className="text-sm font-medium hover:text-primary dark:hover:text-primary" href="#resume" onClick={() => setIsOpen(false)}>RESUME</a>
                    <a className="text-sm font-medium hover:text-primary dark:hover:text-primary" href="#projects" onClick={() => setIsOpen(false)}>PROJECTS</a>
                    <a className="text-sm font-medium hover:text-primary dark:hover:text-primary" href="#contact" onClick={() => setIsOpen(false)}>CONTACT</a>
                    <div className="flex items-center space-x-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                        <a className="text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-primary" href="https://www.linkedin.com/in/mdashraful65/" target="_blank" rel="noopener noreferrer">
                            <i className="fab fa-linkedin-in text-lg"></i>
                        </a>
                        <a className="text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-primary" href="https://github.com/ashrafulislam65" target="_blank" rel="noopener noreferrer">
                            <i className="fab fa-github text-lg"></i>
                        </a>
                        <a className="text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-primary" href="mailto:imroser65@gmail.com">
                            <i className="fas fa-envelope text-lg"></i>
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}
