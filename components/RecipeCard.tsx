
import React from 'react';
import { Recipe } from '../types';
import Icon from './common/Icon';

interface RecipeCardProps {
  recipe: Recipe;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out group">
      <div className="relative">
        <img src={recipe.imageUrl} alt={recipe.recipeName} className="w-full h-48 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <h3 className="absolute bottom-0 left-0 p-4 text-xl font-bold text-white drop-shadow-md">
          {recipe.recipeName}
        </h3>
      </div>
      <div className="p-6">
        <p className="text-gray-600 mb-4 h-20 overflow-hidden">{recipe.description}</p>
        <div className="flex justify-between items-center text-gray-500 text-sm">
          <div className="flex items-center space-x-2">
            <Icon name="time" className="w-5 h-5 text-orange-500" />
            <span>{recipe.cookTime}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="servings" className="w-5 h-5 text-orange-500" />
            <span>Serves {recipe.servings}</span>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-gray-200">
          <h4 className="font-semibold text-gray-700 mb-2">Key Ingredients</h4>
          <div className="flex flex-wrap gap-2">
            {recipe.ingredients.slice(0, 4).map((ingredient, index) => (
              <span key={index} className="bg-orange-100 text-orange-800 text-xs font-medium px-2.5 py-1 rounded-full">
                {ingredient}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
