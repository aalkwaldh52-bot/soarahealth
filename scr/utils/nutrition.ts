export function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function calculateDailyTargets(profile: any) {
  const weight = Number(profile?.weight) || 70;
  const targetCalories = Math.round(weight * 28);
  return {
    calories: targetCalories,
    protein: Math.round((targetCalories * 0.3) / 4),
    carbs: Math.round((targetCalories * 0.4) / 4),
    fats: Math.round((targetCalories * 0.3) / 9),
  };
}

export function summarizeMeals(meals: any[] = []) {
  return meals.reduce(
    (acc, meal) => ({
      calories: acc.calories + (Number(meal?.calories) || 0),
      protein: acc.protein + (Number(meal?.protein) || 0),
      carbs: acc.carbs + (Number(meal?.carbs) || 0),
      fats: acc.fats + (Number(meal?.fats) || 0),
    }),
    { calories: 0, protein: 0, carbs: 0, fats: 0 }
  );
}

export function selectContextualAds(_context?: any) {
  return [];
}
