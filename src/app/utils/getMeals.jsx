import { breakfast, lunch, dinner } from "../data/meals";

function buildMeal(foods, targetCalories) {
  const shuffled = [...foods].sort(() => Math.random() - 0.5);

  const result = [];
  let total = 0;

  for (const food of shuffled) {
    if (total + food.kcal <= targetCalories) {
      result.push(food);
      total += food.kcal;
    }
  }

  return result;
}

export function getMeals(calories) {
  return {
    breakfast: buildMeal(breakfast, calories * 0.3),
    lunch: buildMeal(lunch, calories * 0.4),
    dinner: buildMeal(dinner, calories * 0.3),
  };
}