import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedRecipes from './components/FeaturedRecipes';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import About from './components/About';
import Contact from './components/Contact';
// FIX: Import Page type from types.ts to use it as a shared type.
import { Recipe, Page } from './types';
import { getRecipesByIngredient } from './services/geminiService';
import { initialRecipes } from './constants';

// FIX: Removed local Page type definition, now imported from types.ts

const App: React.FC = () => {
  const [recipes, setRecipes] = useState<Recipe[]>(initialRecipes);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<Page>('Home');

  const handleSearch = useCallback(async (query: string) => {
    if (!query) return;

    setIsLoading(true);
    setError(null);
    setCurrentPage('Recipes'); // Switch to recipes view on search
    try {
      const results = await getRecipesByIngredient(query);
      setRecipes(results);
    } catch (err: any) {
      setError('Failed to fetch recipes. Please try another ingredient.');
      console.error(err);
      // Keep initial recipes on error
      setRecipes(initialRecipes);
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  // To ensure the initial recipes are set on first load.
  useEffect(() => {
    setRecipes(initialRecipes);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'Recipes':
        // The recipes page reuses the hero for its search bar, and shows results.
        return (
          <>
            <Hero onSearch={handleSearch} />
            <FeaturedRecipes recipes={recipes} isLoading={isLoading} error={error} />
          </>
        );
      case 'About':
        return <About />;
      case 'Contact':
        return <Contact />;
      case 'Home':
      default:
        return (
          <>
            <Hero onSearch={handleSearch} />
            <FeaturedRecipes recipes={recipes} isLoading={isLoading} error={error} />
            <Testimonials />
          </>
        );
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen text-gray-800">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      <main>
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default App;