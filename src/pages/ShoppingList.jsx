import { useState } from "react";
import { getPlanning } from "../utils/planning";
import { generateShoppingList } from "../utils/shoppingList";
import {
  getShoppingState,
  toggleShoppingItem
} from "../utils/shoppingState";

function ShoppingList() {
  const planning = getPlanning();
  const items = generateShoppingList(planning);
  const [shoppingState, setShoppingState] = useState(
  getShoppingState()
);


  if (items.length === 0) {
    return <p>Aucune recette planifiée.</p>;
  }

  return (
    <main>
      <h2>Liste de courses</h2>

      <ul className="shopping-list">
        {items.map(item => {
            const key = `${item.name}-${item.unit}`;
            const checked = shoppingState[key] || false;

            return (
            <li
                key={key}
                className={checked ? "checked" : ""}
            >
                <label>
                <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                    setShoppingState(toggleShoppingItem(key))
                    }
                />

                <span>
                    <strong>{item.name}</strong> — {item.qty} {item.unit}
                </span>
                </label>
            </li>
            );
        })}
        </ul>
        
    </main>
  );
}

export default ShoppingList;
