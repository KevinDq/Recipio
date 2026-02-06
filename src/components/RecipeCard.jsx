import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { isFavorite, toggleFavorite } from "../utils/favorites";

function RecipeCard({ recipe }) {
  const navigate = useNavigate();
  const [favorite, setFavorite] = useState(isFavorite(recipe.id));
  const [isDragging, setIsDragging] = useState(false);  
  
  function handleDragStart(e) {
    setIsDragging(true);
    e.dataTransfer.setData("recipeId", recipe.id);
  }

  function handleDragEnd() {
    setTimeout(() => setIsDragging(false), 0);
  }

  function handleClick() {
    if (!isDragging) {
      navigate(`/recipes/${recipe.slug}`);
    }
  }

  function handleFavorite(e) {
    e.stopPropagation(); // IMPORTANT
    const updated = toggleFavorite(recipe.id);
    setFavorite(updated.includes(recipe.id));
  }

  return (    
        <article 
            className="recipe-card" 
            draggable 
            onDragStart={handleDragStart} 
            onDragEnd={handleDragEnd}
            onClick={handleClick}
            role="button"
        >
            <button
            className={`favorite-btn ${favorite ? "active" : ""}`}
            onClick={handleFavorite}
            >
            ❤️
            </button>    
            <img
                src={recipe.image}
                alt={recipe.title}
                className="recipe-card__image"
                draggable={false}
            />

            <div className="recipe-card__content">
                <h3>{recipe.title}</h3>

                <div className="recipe-card__meta">
                <span>{recipe.time} min</span>
                <span>{recipe.kcal} kcal</span>
                </div>

                <div className="recipe-card__tags">
                {recipe.time <= 30 && (
                    <span className="badge badge--highlight">Rapide</span>
                )}
                {recipe.kcal < 500 && (
                    <span className="badge badge--highlight">-500 kcal</span>
                )}  

                {recipe.tags.map(tag => (
                    <span key={tag} className="badge">
                    {tag}
                    </span>
                ))}
                </div>
            </div>
        </article>   
  );
}

export default RecipeCard;
