
import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedRecipes from './components/FeaturedRecipes';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import { Recipe } from './types';
import { getRecipesByIngredient } from './services/geminiService';
import { initialRecipes } from './constants';

const App: React.FC = () => {
  const [recipes, setRecipes] = useState<Recipe[]>(initialRecipes);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(async (query: string) => {
    if (!query) return;

    setIsLoading(true);
    setError(null);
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

  return (
    <div className="bg-gray-50 min-h-screen text-gray-800">
      <Header />
      <main>
        <Hero onSearch={handleSearch} />
        <FeaturedRecipes recipes={recipes} isLoading={isLoading} error={error} />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default App;
