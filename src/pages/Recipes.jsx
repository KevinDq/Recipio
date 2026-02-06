import { useState } from "react";
import { recipes as allRecipes } from "../data/recipes";
import RecipeCard from "../components/RecipeCard";

function Recipes() {
  const [search, setSearch] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);

  const [maxTime, setMaxTime] = useState(60);
  const [maxKcal, setMaxKcal] = useState(800);

  const filteredRecipes = allRecipes.filter(recipe => {
    if (
      search &&
      !recipe.title.toLowerCase().includes(search.toLowerCase())
    ) {
      return false;  }

    if (selectedTags.length > 0) {
      const hasAllTags = selectedTags.every(tag =>
        recipe.tags.includes(tag)
      );
      if (!hasAllTags) return false;
    }

    if (recipe.time > maxTime) return false;
    if (recipe.kcal > maxKcal) return false;

    return true;
  });

  const allTags = Array.from(
    new Set(allRecipes.flatMap(recipe => recipe.tags))
  );

  return (
    <main>
      <h2>Recettes</h2>

      <input
        id="search-bar"
        type="text"
        placeholder="Rechercher une recette..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />     

      <div className="tags-filter">
        {allTags.map(tag => (
          <button
            key={tag}
            className={`tag-btn ${
              selectedTags.includes(tag) ? "active" : ""
            }`}
            onClick={() =>
              setSelectedTags(prev =>
                prev.includes(tag)
                  ? prev.filter(t => t !== tag)
                  : [...prev, tag]
              )
            }
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="range-filters">
        <label>
          Temps max : {maxTime} min
          <input
            type="range"
            min="10"
            max="60"
            step="5"
            value={maxTime}
            onChange={e => setMaxTime(Number(e.target.value))}
          />
        </label>

        <label>
          kcal max : {maxKcal}
          <input
            type="range"
            min="300"
            max="800"
            step="50"
            value={maxKcal}
            onChange={e => setMaxKcal(Number(e.target.value))}
          />
        </label>
      </div>

      <div className="recipes-grid">
        {filteredRecipes.map(recipe => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </main>
  );
}

export default Recipes;
