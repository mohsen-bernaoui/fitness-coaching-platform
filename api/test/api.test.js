// Runs against a real MongoDB: MONGO_URI, or mongodb://127.0.0.1:27017/fitness-test.
const test = require("node:test");
const assert = require("node:assert/strict");
const mongoose = require("mongoose");
const { createApp } = require("../src/app");
const { seed, PASSWORD } = require("../demo/seed");
const { User, Client, Trainer, WorkoutPlan, MealPlan } = require("../src/models");

let server;
let base;
const people = {};

async function request(who, method, path, body) {
  const response = await fetch(base + path, {
    method,
    headers: { "content-type": "application/json", ...(who && { cookie: who }) },
    body: body && JSON.stringify(body),
  });
  return { status: response.status, body: await response.json(), cookie: response.headers.get("set-cookie")?.split(";")[0] };
}

const signIn = async (email) => (await request(null, "POST", "/common/auth/signIn", { email, password: PASSWORD })).cookie;
const clientOf = async (email) => Client.findOne({ User: (await User.findOne({ Email: email }))._id });

test.before(async () => {
  await mongoose.connect(process.env.MONGO_URI ?? "mongodb://127.0.0.1:27017/fitness-test");
  await mongoose.connection.dropDatabase();
  await mongoose.syncIndexes();
  await seed();
  server = createApp({ sessionSecret: "test-secret", secureCookies: false, signInLimit: 100 }).listen(0);
  base = `http://127.0.0.1:${server.address().port}`;

  people.admin = await signIn("admin@fitness.local");
  people.coach = await signIn("trainer@fitness.local");
  people.otherCoach = await signIn("trainer2@fitness.local");
  people.sami = await signIn("client@fitness.local");
  people.samiId = String((await clientOf("client@fitness.local"))._id);
  people.amiraId = String((await clientOf("amira@fitness.local"))._id);
  people.omarId = String((await clientOf("omar@fitness.local"))._id);
});

test.after(async () => {
  server.close();
  await mongoose.disconnect();
});

test("every area needs a session, and the right role", async () => {
  assert.equal((await request(null, "GET", "/trainer/clients/clients")).status, 401);
  assert.equal((await request("session=forged", "GET", "/admin/users")).status, 401);
  assert.equal((await request(people.sami, "GET", "/trainer/clients/clients")).status, 403);
  assert.equal((await request(people.coach, "GET", "/admin/users")).status, 403);
  assert.equal((await request(people.admin, "GET", "/admin/users")).status, 200);
});

test("the app can ask who is signed in", async () => {
  assert.equal((await request(people.coach, "GET", "/common/auth/me")).body.Role, "TRAINER");
  assert.equal((await request(null, "GET", "/common/auth/me")).status, 401);
});

test("no response carries a password hash", async () => {
  for (const [who, path] of [
    [people.admin, "/admin/users"],
    [people.coach, "/trainer/clients/clients/" + people.samiId],
    [people.coach, "/trainer/profile/profile"],
  ]) {
    const { status, body } = await request(who, "GET", path);
    assert.equal(status, 200);
    assert.ok(!JSON.stringify(body).includes("$2"), path);
    assert.ok(!JSON.stringify(body).includes('"Password"'), path);
  }
});

test("a trainer sees only their own clients", async () => {
  const mine = await request(people.coach, "GET", "/trainer/clients/clients");
  assert.equal(mine.body.Clients.length, 3);
  for (const path of [
    `/trainer/clients/clients/${people.amiraId}`,
    `/trainer/progress/progress/${people.amiraId}`,
    `/trainer/progress/analytics/${people.amiraId}`,
    `/trainer/meal-plans/meal-plans/${people.amiraId}`,
  ]) {
    assert.equal((await request(people.coach, "GET", path)).status, 403, path);
  }
  assert.equal((await request(people.coach, "DELETE", `/trainer/clients/clients/${people.amiraId}`)).status, 403);
});

test("a trainer cannot change or hand out another trainer's plan", async () => {
  const theirs = await WorkoutPlan.findOne({ Title: "Hips and shoulders" });
  assert.equal((await request(people.coach, "PUT", `/trainer/workout-plans/workout-plans/${theirs._id}`, { Title: "Mine now" })).status, 404);
  assert.equal((await request(people.coach, "PATCH", `/trainer/workout-plans/workout-plans/${theirs._id}/toggle`, {})).status, 404);

  const own = await WorkoutPlan.findOne({ Title: "Full body, three days" });
  const assign = await request(people.coach, "POST", "/trainer/workout-plans/workout-plans/manage", {
    workoutPlanId: String(own._id),
    clientIds: [people.amiraId],
    action: "assign",
  });
  assert.equal(assign.status, 403);
});

test("a request body cannot set the owner of a plan", async () => {
  const other = await Trainer.findOne({ _id: { $ne: (await Trainer.findOne({ Specialty: /Strength/ }))._id } });
  const created = await request(people.coach, "POST", "/trainer/workout-plans/workout-plans", {
    Title: "New block",
    CreatedBy: String(other._id),
  });
  assert.equal(created.status, 201);
  assert.notEqual(created.body.WorkoutPlan.CreatedBy, String(other._id));
});

test("a client reads and logs only their own plans", async () => {
  const theirs = await WorkoutPlan.findOne({ Title: "Hips and shoulders" });
  assert.equal((await request(people.sami, "GET", `/client/plans/workout/${theirs._id}`)).status, 403);
  assert.equal((await request(people.sami, "POST", "/client/progress/workout", { WorkoutPlanId: String(theirs._id) })).status, 403);

  const logged = await request(people.sami, "POST", "/client/progress/body-metrics", { Weight: 81, Client: people.amiraId });
  assert.equal(logged.status, 201);
  assert.equal(logged.body.ProgressTracking.Client, people.samiId);
});

test("two trainers cannot both claim the same client", async () => {
  const results = await Promise.all(
    [people.coach, people.otherCoach].map((who) => request(who, "POST", "/trainer/clients/assign", { clientIds: [people.omarId] })),
  );
  assert.deepEqual(results.map((r) => r.status).sort(), [200, 409]);
});

test("the list of clients without a trainer hides their contact and body data", async () => {
  const { body } = await request(people.coach, "GET", "/trainer/clients/unassigned");
  assert.ok(!JSON.stringify(body).includes("PhoneNumber"));
});

test("removing a client takes them out of that trainer's plans", async () => {
  const lina = await clientOf("lina@fitness.local");
  assert.equal((await request(people.coach, "DELETE", `/trainer/clients/clients/${lina._id}`)).status, 200);
  assert.equal(await MealPlan.countDocuments({ AssignedTo: lina._id }), 0);
  assert.equal((await request(people.coach, "GET", `/trainer/progress/progress/${lina._id}`)).status, 403);
});

test("nobody can sign up as an administrator", async () => {
  const { status } = await request(null, "POST", "/common/auth/signUp", {
    email: "intruder@fitness.local",
    password: "long-enough-1",
    role: "admin",
  });
  assert.equal(status, 400);
});

test("a sign-up with a bad field leaves nothing behind", async () => {
  const before = await User.countDocuments();
  const { status } = await request(null, "POST", "/common/auth/signUp", {
    email: "half@fitness.local",
    password: "long-enough-1",
    role: "CLIENT",
    userInformation: { FirstName: "Half" },
    roleInformation: {},
  });
  assert.equal(status, 400);
  assert.equal(await User.countDocuments(), before);
});

test("a disabled account loses access at once", async () => {
  const sami = await User.findOne({ Email: "client@fitness.local" });
  assert.equal((await request(people.admin, "PUT", `/admin/users/${sami._id}`, { user: { Active: false, role: "ADMIN" } })).status, 200);
  assert.equal((await User.findById(sami._id)).role, "CLIENT");
  assert.equal((await request(people.sami, "GET", "/client/plans/workout")).status, 401);
});

test("admin screens get names with plans and progress", async () => {
  const plans = await request(people.admin, "GET", "/admin/workout-plans");
  const plan = plans.body.WorkoutPlans.find((each) => each.Title === "Full body, three days");
  assert.equal(plan.CreatedBy.User.FirstName, "Karim");
  assert.ok(plan.AssignedTo.every((client) => client.info.FirstName));

  const progress = await request(people.admin, "GET", "/admin/progress/progress-tracking");
  assert.ok(progress.body.ProgressTrackings.every((entry) => entry.Client.name));
});

test("a client checks in once a week, and only their own coach can answer", async () => {
  const mine = "/client/check-ins/current";
  const youssef = await signIn("youssef@fitness.local"); // earlier tests disable Sami and release Lina
  assert.equal((await request(youssef, "PUT", mine, { Energy: 6 })).status, 400);
  assert.equal((await request(people.coach, "PUT", mine, { Energy: 3 })).status, 403);

  const first = await request(youssef, "PUT", mine, { Energy: 3, SleepHours: 7, Note: "Knee felt fine" });
  assert.equal(first.status, 200);
  const again = await request(youssef, "PUT", mine, { Energy: 4, Feedback: "Perfect week, says me" });
  assert.equal(again.body.CheckIn._id, first.body.CheckIn._id);
  assert.equal(again.body.CheckIn.Energy, 4);
  assert.equal(again.body.CheckIn.Note, "Knee felt fine");
  assert.equal(again.body.CheckIn.Feedback, undefined);

  const answer = `/trainer/check-ins/${first.body.CheckIn._id}/feedback`;
  assert.equal((await request(people.otherCoach, "PUT", answer, { Feedback: "Hello" })).status, 403);
  assert.equal((await request(youssef, "PUT", answer, { Feedback: "Hello" })).status, 403);
  assert.equal((await request(people.coach, "PUT", answer, { Feedback: "  " })).status, 400);
  assert.ok(!(await request(people.otherCoach, "GET", "/trainer/check-ins")).body.CheckIns.some((c) => c._id === first.body.CheckIn._id));

  assert.equal((await request(people.coach, "PUT", answer, { Feedback: "Add one set to the squats" })).status, 200);
  const listed = (await request(youssef, "GET", "/client/check-ins")).body.CheckIns;
  assert.equal(listed.find((c) => c._id === first.body.CheckIn._id).Feedback, "Add one set to the squats");
  // Once answered, the check-in is a record of what the coach replied to.
  assert.equal((await request(youssef, "PUT", mine, { Energy: 1 })).status, 409);
});
