import { NavLink } from "react-router-dom";

function Home() {
  return (
    <main className="home">
      <img id="bg" src="images/bg.jpg" alt="" />

      <h2>Planifiez vos repas simplement 🍽️</h2>

      <p className="home-intro">
        Recipio vous aide à organiser vos repas de la semaine,
        découvrir des recettes et générer automatiquement
        votre liste de courses.
      </p>

      <div className="home-actions">
        <NavLink to="/recipes" className="btn">
          Voir les recettes
        </NavLink>

        <NavLink to="/planning" className="btn btn-secondary">
          Planifier la semaine
        </NavLink>

        <NavLink to="/shopping-list" className="btn btn-secondary">
          Liste de courses
        </NavLink>
      </div>
    </main>
  );
}

export default Home;
