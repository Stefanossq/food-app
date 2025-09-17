export interface Recipe {
  recipeName: string;
  description: string;
  cookTime: string;
  servings: string;
  ingredients: string[];
  instructions: string[];
  imageUrl: string;
}

// FIX: Add Page type to be shared across components.
export type Page = 'Home' | 'Recipes' | 'About' | 'Contact';
