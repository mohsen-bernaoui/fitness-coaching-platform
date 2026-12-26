/** Summaries of a client's progress entries, oldest first. */
function analytics(entries) {
  const rate = (count) => (entries.length ? (count / entries.length) * 100 : 0);
  const workouts = entries.filter((entry) => entry.WorkoutProgress?.length).length;
  const meals = entries.filter((entry) => entry.NutritionProgress?.length).length;
  const moods = { excellent: 0, good: 0, neutral: 0, poor: 0, terrible: 0 };
  for (const entry of entries) if (entry.Mood) moods[entry.Mood] += 1;
  return {
    weightTrend: entries.map((entry) => ({ date: entry.Date, weight: entry.Weight })),
    bodyFatTrend: entries.map((entry) => ({ date: entry.Date, bodyFat: entry.BodyFatPercentage })),
    workoutCompletion: { completed: workouts, total: entries.length, completionRate: rate(workouts) },
    nutritionAdherence: { adhered: meals, total: entries.length, adherenceRate: rate(meals) },
    moodDistribution: moods,
  };
}

module.exports = { analytics };
