
import React from 'react';
import { Recipe } from '../types';
import RecipeCard from './RecipeCard';

interface FeaturedRecipesProps {
  recipes: Recipe[];
  isLoading: boolean;
  error: string | null;
}

const LoadingSkeleton: React.FC = () => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden animate-pulse">
    <div className="bg-gray-300 h-48 w-full"></div>
    <div className="p-6">
      <div className="h-6 bg-gray-300 rounded w-3/4 mb-4"></div>
      <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
      <div className="h-4 bg-gray-300 rounded w-5/6"></div>
      <div className="flex justify-between mt-6">
        <div className="h-5 bg-gray-300 rounded w-1/4"></div>
        <div className="h-5 bg-gray-300 rounded w-1/4"></div>
      </div>
    </div>
  </div>
);

const FeaturedRecipes: React.FC<FeaturedRecipesProps> = ({ recipes, isLoading, error }) => {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">AI-Powered Recipe Ideas</h2>
          <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
            {isLoading ? "Searching for the best recipes..." : "Explore our hand-picked and AI-generated favorites."}
          </p>
        </div>
        
        {error && (
            <div className="text-center bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative" role="alert">
                <strong className="font-bold">Oops! </strong>
                <span className="block sm:inline">{error}</span>
            </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading 
            ? Array.from({ length: 3 }).map((_, index) => <LoadingSkeleton key={index} />)
            : recipes.map((recipe, index) => <RecipeCard key={index} recipe={recipe} />)}
        </div>
      </div>
    </section>
  );
};

export default FeaturedRecipes;
