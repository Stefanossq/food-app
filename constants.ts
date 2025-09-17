import { Recipe, Page } from './types';

// FIX: Add explicit type for navLinks to ensure type safety.
export const navLinks: { name: Page, href: string }[] = [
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
    instructions: [
      "Preheat your grill or broiler.",
      "Slice the baguette into 1/2-inch thick slices and arrange on a baking sheet.",
      "Toast the bread until golden brown on both sides.",
      "Rub one side of each toast slice with a halved garlic clove.",
      "In a bowl, mix diced tomatoes, chopped basil, minced garlic, and olive oil. Season with salt and pepper.",
      "Spoon the tomato mixture onto the toasted bread just before serving."
    ],
    imageUrl: "https://picsum.photos/seed/bruschetta/600/400"
  },
  {
    recipeName: "Creamy Avocado Pasta",
    description: "A rich and vegan pasta sauce made from blended avocados, lemon juice, and herbs.",
    cookTime: "20 min",
    servings: "2-3",
    ingredients: ["Pasta", "Avocados", "Lemon Juice", "Garlic", "Olive Oil", "Red Pepper Flakes"],
    instructions: [
      "Cook pasta according to package directions. Drain, reserving about 1/2 cup of pasta water.",
      "While pasta is cooking, combine avocados, lemon juice, garlic, and olive oil in a food processor or blender.",
      "Blend until smooth and creamy. Season with salt, pepper, and red pepper flakes.",
      "Toss the cooked pasta with the avocado sauce, adding reserved pasta water a little at a time to reach desired consistency.",
      "Serve immediately."
    ],
    imageUrl: "https://picsum.photos/seed/pasta/600/400"
  },
  {
    recipeName: "Spicy Chicken Stir-Fry",
    description: "A quick and flavorful stir-fry with tender chicken, crisp vegetables, and a savory sauce.",
    cookTime: "25 min",
    servings: "4",
    ingredients: ["Chicken Breast", "Broccoli", "Bell Peppers", "Soy Sauce", "Ginger", "Garlic", "Sriracha"],
    instructions: [
      "In a small bowl, whisk together soy sauce, minced ginger, minced garlic, and Sriracha.",
      "Cut chicken breast into bite-sized pieces. Heat oil in a large skillet or wok over medium-high heat.",
      "Add chicken and cook until browned and cooked through. Remove from skillet.",
      "Add broccoli and bell peppers to the skillet and stir-fry for 3-5 minutes until tender-crisp.",
      "Return chicken to the skillet, pour the sauce over everything, and toss to coat.",
      "Serve hot, with rice if desired."
    ],
    imageUrl: "https://picsum.photos/seed/stirfry/600/400"
  }
];