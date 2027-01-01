// Each ingredient is measured in recipe portions. Days are one-based.
const recipes = [
  {name:"Palak paneer", needs:["Spinach","Paneer","Tomato"]},
  {name:"Spinach dal", needs:["Spinach","Dal"]},
  {name:"Paneer roll", needs:["Paneer","Roti"]},
  {name:"Tomato rice", needs:["Tomato","Rice"]},
  {name:"Dal rice", needs:["Dal","Rice"]},
  {name:"Paneer bhurji", needs:["Paneer","Tomato"]},
  {name:"Spinach roll", needs:["Spinach","Roti"]}
];

function plan(stock, days) {
  if (!Number.isInteger(days) || days < 1 || days > 5) throw Error("Choose 1 to 5 days.");
  for (const item of Object.values(stock)) {
    if (!Number.isInteger(item.count) || item.count < 0 || item.count > 99 ||
        !Number.isInteger(item.by) || item.by < 1 || item.by > 30) {
      throw Error("Use 0–99 portions and target days from 1 to 30.");
    }
  }
  let best = {meals:[], used:0, urgent:0};
  function search(meals, used, urgent) {
    if (meals.length > best.meals.length ||
        (meals.length === best.meals.length && (urgent > best.urgent ||
        (urgent === best.urgent && used > best.used)))) {
      best = {meals:[...meals], used, urgent};
    }
    if (meals.length === days) return;
    for (const recipe of recipes) {
      if (!recipe.needs.every(key => stock[key]?.count > 0 && stock[key].by > meals.length)) continue;
      const due = recipe.needs.filter(key => stock[key].by <= days).length;
      for (const key of recipe.needs) stock[key].count--;
      search([...meals, recipe], used + recipe.needs.length, urgent + due);
      for (const key of recipe.needs) stock[key].count++;
    }
  }
  search([], 0, 0);
  return best;
}

if (typeof module !== "undefined") module.exports = plan;
