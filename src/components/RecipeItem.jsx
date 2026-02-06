function RecipeItem({ recipe }) {
  function handleDragStart(e) {
    e.dataTransfer.setData("recipeId", recipe.id);
  }

  return (
    <div
      className="recipe-item"
      draggable
      onDragStart={handleDragStart}
    >
      {recipe.title}
    </div>
  );
}

export default RecipeItem;
