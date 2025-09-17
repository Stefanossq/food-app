
import React, { useEffect } from 'react';
import { Recipe } from '../types';
import Icon from './common/Icon';

interface RecipeModalProps {
  recipe: Recipe;
  onClose: () => void;
}

const RecipeModal: React.FC<RecipeModalProps> = ({ recipe, onClose }) => {
  // Effect to handle 'Escape' key press and body scroll lock
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 bg-black/70 z-50 flex justify-center items-center p-4 transition-opacity duration-300"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="recipe-modal-title"
    >
      <div
        className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
      >
        <div className="relative">
          <img src={recipe.imageUrl} alt={recipe.recipeName} className="w-full h-64 object-cover rounded-t-lg" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/70 rounded-full p-2 text-gray-800 hover:bg-white transition-colors"
            aria-label="Close recipe details"
          >
            <Icon name="close" className="w-6 h-6" />
          </button>
        </div>
        <div className="p-6 md:p-8">
          <h2 id="recipe-modal-title" className="text-3xl font-bold text-gray-800 mb-2">{recipe.recipeName}</h2>
          <p className="text-gray-600 mb-6">{recipe.description}</p>
          
          <div className="flex justify-start items-center text-gray-600 text-md space-x-8 mb-6 border-y border-gray-200 py-4">
            <div className="flex items-center space-x-2">
              <Icon name="time" className="w-6 h-6 text-orange-500" />
              <span className="font-medium">{recipe.cookTime}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="servings" className="w-6 h-6 text-orange-500" />
              <span className="font-medium">Serves {recipe.servings}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-700 mb-4">Ingredients</h3>
              <ul className="space-y-2 text-gray-600 list-disc list-inside">
                {recipe.ingredients.map((ingredient, index) => (
                  <li key={index}>{ingredient}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-700 mb-4">Instructions</h3>
              <ol className="space-y-3 text-gray-600 list-decimal list-inside">
                 {recipe.instructions.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default RecipeModal;