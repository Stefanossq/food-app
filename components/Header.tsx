import React, { useState } from 'react';
import { navLinks } from '../constants';
import Icon from './common/Icon';
// FIX: Import Page type for strong typing of props.
import { Page } from '../types';

interface HeaderProps {
  // FIX: Update prop types to use the shared Page type instead of string for better type safety.
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // FIX: Use Page type for the page parameter.
  const handleNavClick = (page: Page) => {
    onNavigate(page);
    setIsMenuOpen(false); // Close mobile menu on navigation
  };

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div 
            className="text-2xl font-bold text-orange-600 cursor-pointer"
            onClick={() => handleNavClick('Home')}
            aria-label="FlavorVerse Home"
          >
            Flavor<span className="text-gray-800">Verse</span>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button 
                key={link.name} 
                onClick={() => handleNavClick(link.name)} 
                className={`transition-colors duration-300 ${
                  currentPage === link.name 
                  ? 'text-orange-600 font-semibold' 
                  : 'text-gray-600 hover:text-orange-600'
                }`}
              >
                {link.name}
              </button>
            ))}
          </nav>
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-gray-600 hover:text-orange-600 transition-colors duration-300">Log In</button>
            <button className="bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition-colors duration-300 shadow-md">
              Sign Up
            </button>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-800">
              {isMenuOpen ? <Icon name="close" /> : <Icon name="menu" />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-lg absolute top-full left-0 w-full">
          <nav className="flex flex-col items-center space-y-4 p-6">
            {navLinks.map((link) => (
              <button 
                key={link.name} 
                onClick={() => handleNavClick(link.name)} 
                className={`text-lg w-full text-center py-2 transition-colors duration-300 ${
                  currentPage === link.name 
                  ? 'text-orange-600 font-semibold' 
                  : 'text-gray-600 hover:text-orange-600'
                }`}
              >
                {link.name}
              </button>
            ))}
            <div className="flex flex-col w-full space-y-3 pt-4 border-t border-gray-200">
                <button className="text-gray-600 hover:text-orange-600 transition-colors duration-300 py-2">Log In</button>
                <button className="bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition-colors duration-300 shadow-md">
                  Sign Up
                </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;