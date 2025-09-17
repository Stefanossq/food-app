
import { GoogleGenAI, Type } from "@google/genai";
import { Recipe } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const recipeSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      recipeName: {
        type: Type.STRING,
        description: 'The name of the recipe.',
      },
      description: {
        type: Type.STRING,
        description: 'A brief, appetizing description of the dish.',
      },
      cookTime: {
        type: Type.STRING,
        description: 'Estimated cooking time, e.g., "30 min".',
      },
      servings: {
        type: Type.STRING,
        description: 'Number of servings, e.g., "4".',
      },
      ingredients: {
        type: Type.ARRAY,
        items: {
          type: Type.STRING,
        },
        description: 'A list of key ingredients for the recipe.',
      },
      instructions: {
        type: Type.ARRAY,
        items: {
          type: Type.STRING,
        },
        description: 'A step-by-step list of instructions for preparing the dish.',
      },
    },
    required: ["recipeName", "description", "cookTime", "servings", "ingredients", "instructions"],
  },
};


export const getRecipesByIngredient = async (ingredient: string): Promise<Recipe[]> => {
  try {
    const prompt = `Generate 3 diverse and delicious recipes that feature ${ingredient}. The recipes should be distinct from each other. For each recipe, provide a name, a short description, the cook time, the number of servings, a list of key ingredients, and step-by-step instructions.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: recipeSchema,
      },
    });

    const jsonText = response.text.trim();
    const parsedRecipes = JSON.parse(jsonText) as Omit<Recipe, 'imageUrl'>[];
    
    // Add a placeholder image URL to each recipe
    const recipesWithImages: Recipe[] = parsedRecipes.map((recipe, index) => ({
      ...recipe,
      imageUrl: `https://picsum.photos/seed/${encodeURIComponent(recipe.recipeName)}/${600 + index}/${400 + index}`
    }));

    return recipesWithImages;
  } catch (error) {
    console.error("Error fetching recipes from Gemini API:", error);
    throw new Error("Failed to generate recipes.");
  }
};