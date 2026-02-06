import { useState } from "react";
import { recipes } from "../data/recipes";
import { getPlanning, savePlanning } from "../utils/planning";
import RecipeCard from "../components/RecipeCard";
import RecipeItem from "../components/RecipeItem";


const days = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday"
];

const dayLabels = {
  monday: "Lundi",
  tuesday: "Mardi",
  wednesday: "Mercredi",
  thursday: "Jeudi",
  friday: "Vendredi",
  saturday: "Samedi",
  sunday: "Dimanche"
};

function Planning() {
  const [planning, setPlanning] = useState(getPlanning());

  function handleDrop(e, day) {
    const recipeId = Number(e.dataTransfer.getData("recipeId"));
    if (!recipeId) return;

    if (planning[day].includes(recipeId)) return;

    const updated = {
      ...planning,
      [day]: [...planning[day], recipeId]
    };

    setPlanning(updated);
    savePlanning(updated);
  }

  function removeFromDay(day, recipeId) {
    const updated = {
      ...planning,
      [day]: planning[day].filter(id => id !== recipeId)
    };

    setPlanning(updated);
    savePlanning(updated);
  }

  return (
    <main className="planning-layout">
      {/* COLONNE GAUCHE : RECETTES */}
      <aside className="planning-recipes">
        <h2>Ajouter une recette</h2>

        <div className="recipes-list">
          {recipes.map(recipe => (
            <RecipeItem key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </aside>

      {/* COLONNE DROITE : PLANNING */}
      <section className="planning-board">
        <h2>Planning de la semaine</h2>

        <div className="planning-grid">
          {days.map(day => (
            <div
              key={day}
              className="planning-day"
              onDragOver={e => e.preventDefault()}
              onDrop={e => handleDrop(e, day)}
            >
              <h3>{dayLabels[day]}</h3>

              {planning[day].map(id => {
                const recipe = recipes.find(r => r.id === id);
                if (!recipe) return null;

                return (
                  <div key={id} className="planning-item">
                    <span>{recipe.title}</span>
                    <button
                      onClick={() => removeFromDay(day, id)}
                      className="remove-btn"
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Planning;
