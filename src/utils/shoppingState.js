const STORAGE_KEY = "recipio-shopping-state";

export function getShoppingState() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
}

export function toggleShoppingItem(key) {
  const state = getShoppingState();
  const updated = {
    ...state,
    [key]: !state[key]
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}
