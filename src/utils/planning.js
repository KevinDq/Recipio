const STORAGE_KEY = "recipio-planning";

export function getPlanning() {
  const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
  if (!data) {
    return {
      monday: [],
      tuesday: [],
      wednesday: [],
      thursday: [],
      friday: [],
      saturday: [],
      sunday: []
    };
  }
  return data;
}


export function savePlanning(planning) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(planning));
}

export function countPlannedRecipes(planning) {
  return Object.values(planning).reduce(
    (total, day) => total + day.length,
    0
  );
}
