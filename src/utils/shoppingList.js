import { recipes } from "../data/recipes";

export function generateShoppingList(planning) {
  const result = {};

  Object.values(planning).forEach(dayRecipes => {
    dayRecipes.forEach(recipeId => {
      const recipe = recipes.find(r => r.id === recipeId);
      if (!recipe) return;

      recipe.ingredients.forEach(ing => {
        const key = `${ing.name}-${ing.unit}`;

        if (!result[key]) {
          result[key] = {
            name: ing.name,
            qty: ing.qty,
            unit: ing.unit
          };
        } else {
          result[key].qty += ing.qty;
        }
      });
    });
  });

  return Object.values(result);
}
