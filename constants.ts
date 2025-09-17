
import { Recipe } from './types';

export const navLinks = [
  { name: 'Home', href: '#' },
  { name: 'Recipes', href: '#' },
  { name: 'About', href: '#' },
  { name: 'Contact', href: '#' },
];

export const initialRecipes: Recipe[] = [
  {
    recipeName: "Classic Tomato Bruschetta",
    description: "A timeless Italian appetizer featuring fresh tomatoes, basil, garlic, and olive oil on toasted bread.",
    cookTime: "15 min",
    servings: "4-6",
    ingredients: ["Baguette", "Tomatoes", "Garlic", "Fresh Basil", "Olive Oil", "Salt", "Pepper"],
    imageUrl: "https://picsum.photos/seed/bruschetta/600/400"
  },
  {
    recipeName: "Creamy Avocado Pasta",
    description: "A rich and vegan pasta sauce made from blended avocados, lemon juice, and herbs.",
    cookTime: "20 min",
    servings: "2-3",
    ingredients: ["Pasta", "Avocados", "Lemon Juice", "Garlic", "Olive Oil", "Red Pepper Flakes"],
    imageUrl: "https://picsum.photos/seed/pasta/600/400"
  },
  {
    recipeName: "Spicy Chicken Stir-Fry",
    description: "A quick and flavorful stir-fry with tender chicken, crisp vegetables, and a savory sauce.",
    cookTime: "25 min",
    servings: "4",
    ingredients: ["Chicken Breast", "Broccoli", "Bell Peppers", "Soy Sauce", "Ginger", "Garlic", "Sriracha"],
    imageUrl: "https://picsum.photos/seed/stirfry/600/400"
  }
];
