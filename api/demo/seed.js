// Made-up people and plans for trying the app. Runs only when SEED_DEMO=true and the database is empty.
const { createAccount, moveClient } = require("../src/accounts");
const { User, Trainer, Client, WorkoutPlan, MealPlan, ProgressTracking, CheckIn } = require("../src/models");
const { weekStart } = require("../src/week");

const PASSWORD = "Demo-pass-2026";

const person = (FirstName, LastName, phone, extra = {}) => ({
  FirstName,
  LastName,
  PhoneNumber: phone,
  Dateofbirth: "1996-04-12",
  Gender: "Female",
  Address: { Country: "Tunisia", State: "Tunis", City: "Tunis", ZipCode: "1000", Street: "12 Demo Street" },
  Height: 170,
  Weight: 70,
  FitnessLevel: "intermediate",
  ...extra,
});

const account = (email, role, userInformation, roleInformation) =>
  createAccount({ email, password: PASSWORD, role, userInformation, roleInformation });

const profileOf = async (result) => (result.user.role === "CLIENT" ? Client : Trainer).findOne({ User: result.user._id });

const daysAgo = (days) => new Date(Date.now() - days * 86400000);

async function seed() {
  if (await User.exists({})) return;
  await createAccount({ email: "admin@fitness.local", password: PASSWORD, role: "ADMIN" });

  const coach = await profileOf(
    await account("trainer@fitness.local", "TRAINER", person("Karim", "Haddad", "20000001", { Gender: "Male" }), {
      Specialty: "Strength and conditioning",
      Certifications: ["NASM CPT", "Precision Nutrition L1"],
      Bio: "Coaches beginners through their first year of lifting.",
      ExperienceYears: 6,
    }),
  );
  const other = await profileOf(
    await account("trainer2@fitness.local", "TRAINER", person("Nadia", "Ben Salah", "20000002"), {
      Specialty: "Mobility and endurance",
      ExperienceYears: 4,
    }),
  );

  const people = [
    ["client@fitness.local", "Sami", "Trabelsi", "20000011", coach, ["Build muscle", "Squat 100 kg"], 82, "Male"],
    ["lina@fitness.local", "Lina", "Gharbi", "20000012", coach, ["Lose fat", "Run 10 km"], 68, "Female"],
    ["youssef@fitness.local", "Youssef", "Mansour", "20000013", coach, ["General fitness"], 90, "Male"],
    ["amira@fitness.local", "Amira", "Jebali", "20000014", other, ["Mobility"], 61, "Female"],
    ["omar@fitness.local", "Omar", "Chaabane", "20000015", null, ["Get started"], 77, "Male"],
  ];
  const clients = [];
  for (const [email, first, last, phone, trainer, goals, weight, gender] of people) {
    const client = await profileOf(
      await account(email, "CLIENT", person(first, last, phone, { Weight: weight, Gender: gender }), {
        FitnessGoals: goals,
        PreferredWorkoutTypes: ["Strength"],
        DietaryPreferences: ["High protein"],
      }),
    );
    if (trainer) {
      client.Trainer = trainer._id;
      await client.save();
      await moveClient(client._id, trainer._id);
    }
    clients.push(client);
  }
  const [sami, lina, youssef, amira] = clients;

  const workout = await WorkoutPlan.create({
    Title: "Full body, three days",
    Description: "Squat, press and pull three times a week, adding a little weight each session.",
    CreatedBy: coach._id,
    AssignedTo: [sami._id, lina._id],
    DurationWeeks: 8,
    Difficulty: "beginner",
    Exercises: [
      { Name: "Back squat", Sets: 3, Reps: 8, RestPeriod: 120, MuscleGroups: ["Legs"] },
      { Name: "Bench press", Sets: 3, Reps: 8, RestPeriod: 120, MuscleGroups: ["Chest"] },
      { Name: "Barbell row", Sets: 3, Reps: 10, RestPeriod: 90, MuscleGroups: ["Back"] },
    ],
  });
  await WorkoutPlan.create({
    Title: "Conditioning circuit",
    CreatedBy: coach._id,
    AssignedTo: [youssef._id],
    DurationWeeks: 6,
    Difficulty: "intermediate",
    Exercises: [{ Name: "Kettlebell swing", Sets: 4, Reps: 15, RestPeriod: 60, MuscleGroups: ["Hips"] }],
  });
  await WorkoutPlan.create({
    Title: "Hips and shoulders",
    CreatedBy: other._id,
    AssignedTo: [amira._id],
    DurationWeeks: 4,
    Difficulty: "beginner",
    Exercises: [{ Name: "90/90 hip switch", Sets: 3, Reps: 10, MuscleGroups: ["Hips"] }],
  });
  const meals = await MealPlan.create({
    Title: "High protein, 2200 kcal",
    CreatedBy: coach._id,
    AssignedTo: [sami._id, lina._id],
    DurationDays: 28,
    TotalCalories: 2200,
    Macros: { Protein: 160, Carbs: 230, Fats: 70 },
    Meals: [
      { MealType: "breakfast", Name: "Oats with yoghurt and dates", Calories: 550, Protein: 35 },
      { MealType: "lunch", Name: "Chicken, couscous and vegetables", Calories: 750, Protein: 55 },
      { MealType: "dinner", Name: "Tuna salad with bread", Calories: 600, Protein: 45 },
      { MealType: "snack", Name: "Cottage cheese and almonds", Calories: 300, Protein: 25 },
    ],
  });

  const moods = ["neutral", "good", "good", "excellent", "good", "neutral", "excellent", "good"];
  for (const [client, start] of [[sami, 84.5], [lina, 70.2]]) {
    for (let week = 0; week < 8; week += 1) {
      await ProgressTracking.create({
        Client: client._id,
        Date: daysAgo((7 - week) * 7),
        Weight: Number((start - week * 0.4).toFixed(1)),
        BodyFatPercentage: Number((23 - week * 0.35).toFixed(1)),
        BodyMeasurements: { Chest: 100, Waist: 86 - week * 0.5, Hips: 98, Arms: 34, Thighs: 56 },
        Mood: moods[week],
        EnergyLevel: 6 + (week % 3),
        WorkoutProgress: week % 4 === 3 ? [] : [{ WorkoutPlan: workout._id, CompletedExercises: [] }],
        NutritionProgress: week % 3 === 2 ? [] : [{ MealPlan: meals._id, DateLogged: daysAgo((7 - week) * 7), CaloriesConsumed: 2150 }],
      });
    }
  }
  // Accounts joined over several months, so the growth chart has something to show.
  const users = await User.find().sort({ _id: 1 });
  const joined = [190, 180, 150, 120, 95, 60, 35, 10];
  for (const [index, user] of users.entries()) {
    await User.collection.updateOne({ _id: user._id }, { $set: { createdAt: daysAgo(joined[index] ?? 0) } });
  }
  // Weekly check-ins: answered ones, and two waiting for the coach.
  const week = (ago) => weekStart(daysAgo(ago * 7));
  const answered = (Client, ago, values, Feedback) => ({
    Client: Client._id, Week: week(ago), ...values, Feedback, FeedbackAt: daysAgo(ago * 7 - 2),
  });
  await CheckIn.insertMany([
    answered(sami, 2, { Energy: 3, Weight: 83.3, SleepHours: 6.5, Note: "Busy week, I missed one session." },
      "Two good sessions beat three rushed ones. Block Friday evening now."),
    answered(sami, 1, { Energy: 4, Weight: 82.6, SleepHours: 7, Note: "All three sessions done." },
      "Great. Add 2.5 kg to the squat this week and keep the rest as it is."),
    { Client: lina._id, Week: week(0), Energy: 2, SleepHours: 5.5, Note: "Legs still sore from the intervals." },
    { Client: youssef._id, Week: week(1), Energy: 4, Weight: 89.1, SleepHours: 7.5, Note: "Felt strong." },
  ]);
  console.log("Demo data created.");
}

module.exports = { seed, PASSWORD };
