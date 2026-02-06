import { NavLink } from "react-router-dom";
import { getPlanning } from "../utils/planning";
import { countPlannedRecipes } from "../utils/planning";
import { useState } from "react";
import { getTheme, toggleTheme } from "../utils/theme";


function Header() {
  const planning = getPlanning();
  const count = countPlannedRecipes(planning);
  const [theme, setTheme] = useState(getTheme());

  return (
    <header className="header">
      <h1 className="logo">Recipio 🍽️</h1>

      <nav className="nav">
        <NavLink to="/" end>Accueil</NavLink>
        <NavLink to="/recipes">Recettes</NavLink>
        <NavLink to="/planning">
          Planning {count > 0 && <span className="badge-count">{count}</span>}
        </NavLink>
        <NavLink to="/shopping-list">Courses</NavLink>
      </nav>
      <button
        className="theme-toggle"
        onClick={() => setTheme(toggleTheme())}
        aria-label="Changer le thème"
        >
        {theme === "dark" ? "☀️" : "🌙"}
      </button>

    </header>
  );
}

export default Header;
