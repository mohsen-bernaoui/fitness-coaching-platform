const bcrypt = require("bcryptjs");
const { User, UserInformation, Admin, Trainer, Client, WorkoutPlan, MealPlan, ProgressTracking } = require("./models");
const { fail, pick } = require("./http");

const PERSON = ["FirstName", "LastName", "PhoneNumber", "Dateofbirth", "Gender", "Address", "Height", "Weight", "FitnessLevel"];
const CLIENT = ["FitnessGoals", "PreferredWorkoutTypes", "DietaryPreferences", "Restrictions"];
const TRAINER = ["Specialty", "Certifications", "Bio", "ExperienceYears", "AvailableForHire"];

async function createAccount({ email, password, role, userInformation, roleInformation }) {
  if (typeof email !== "string" || typeof password !== "string") fail(400, "Email and password are required");
  if (password.length < 8 || password.length > 72) fail(400, "Password must be 8 to 72 characters");
  if (await User.exists({ Email: email.trim().toLowerCase() })) fail(409, "That email is already in use");

  const user = new User({ Email: email, Password: await bcrypt.hash(password, 12), role });
  const info =
    role === "ADMIN" ? null : new UserInformation({ ...pick(userInformation, PERSON), User: user._id });
  if (info) user.UserInformation = info._id;
  const profile =
    role === "TRAINER"
      ? new Trainer({ ...pick(roleInformation, TRAINER), User: user._id })
      : role === "CLIENT"
        ? new Client({ ...pick(roleInformation, CLIENT), User: user._id })
        : new Admin({ User: user._id });

  const documents = [info, user, profile].filter(Boolean);
  // Validate everything first, so a bad field leaves nothing half created.
  await Promise.all(documents.map((document) => document.validate()));
  try {
    for (const document of documents) await document.save();
  } catch (error) {
    await Promise.all(documents.map((document) => document.deleteOne()));
    throw error;
  }
  return { user, info };
}

/** Client.Trainer is what access checks read; Trainer.Clients mirrors it for the screens. */
async function moveClient(clientId, trainerId) {
  await Trainer.updateMany({ Clients: clientId }, { $pull: { Clients: clientId } });
  if (trainerId) await Trainer.updateOne({ _id: trainerId }, { $addToSet: { Clients: clientId } });
}

async function deleteAccount(user) {
  if (user.role === "CLIENT") {
    const client = await Client.findOneAndDelete({ User: user._id });
    if (client) {
      await moveClient(client._id, null);
      await WorkoutPlan.updateMany({}, { $pull: { AssignedTo: client._id } });
      await MealPlan.updateMany({}, { $pull: { AssignedTo: client._id } });
      await ProgressTracking.deleteMany({ Client: client._id });
    }
  }
  if (user.role === "TRAINER") {
    const trainer = await Trainer.findOneAndDelete({ User: user._id });
    if (trainer) {
      await Client.updateMany({ Trainer: trainer._id }, { $unset: { Trainer: 1 } });
      await WorkoutPlan.deleteMany({ CreatedBy: trainer._id });
      await MealPlan.deleteMany({ CreatedBy: trainer._id });
    }
  }
  await Admin.deleteOne({ User: user._id });
  await UserInformation.deleteOne({ User: user._id });
  await user.deleteOne();
}

module.exports = { createAccount, deleteAccount, moveClient, PERSON, CLIENT, TRAINER };
