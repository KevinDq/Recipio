import { useParams } from "react-router-dom";
import { recipes } from "../data/recipes";
import { isFavorite, toggleFavorite } from "../utils/favorites";
import { useState } from "react";


function RecipeDetail() {
  const { slug } = useParams();
  const recipe = recipes.find(r => r.slug === slug);

  const [favorite, setFavorite] = useState(isFavorite(recipe.id));

function handleFavorite() {
  const updated = toggleFavorite(recipe.id);
  setFavorite(updated.includes(recipe.id));
}


  const [servings, setServings] = useState(recipe.servings);

  if (!recipe) {
    return <p>Recette introuvable</p>;
  }

  const ratio = servings / recipe.servings;

  return (
    <main className="recipe-detail">
        <button onClick={handleFavorite}>
            {favorite ? "❤️ Retirer des favoris" : "🤍 Ajouter aux favoris"}
        </button>

      <img
        src={recipe.image}
        alt={recipe.title}
        className="recipe-detail__image"
      />

      <h2>{recipe.title}</h2>

      <p>
        ⏱ {recipe.time} min · 🔥 {recipe.kcal} kcal
      </p>

      <div className="servings">
        <label>Portions :</label>
        <input
          type="number"
          min="1"
          value={servings}
          onChange={e => setServings(Number(e.target.value))}
        />
      </div>

      <h3>Ingrédients</h3>
      <ul>
        {recipe.ingredients.map(ing => (
          <li key={ing.name}>
            {Math.round(ing.qty * ratio)} {ing.unit} {ing.name}
          </li>
        ))}
      </ul>

      <h3>Préparation</h3>
      <ol>
        {recipe.steps.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ol>
    </main>
  );
}

export default RecipeDetail;
