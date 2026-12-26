const jwt = require("jsonwebtoken");
const { User, Trainer, Client } = require("./models");
const { fail } = require("./http");

const COOKIE = "session";
const HOURS = 8;

function startSession(res, user, config) {
  const token = jwt.sign({ sub: String(user._id) }, config.sessionSecret, { expiresIn: `${HOURS}h` });
  res.cookie(COOKIE, token, {
    httpOnly: true,
    sameSite: "strict",
    secure: config.secureCookies,
    maxAge: HOURS * 3600 * 1000,
  });
}

const endSession = (res) => res.clearCookie(COOKIE);

/** The active account behind the session cookie, or 401. */
async function signedInUser(req, config) {
  let userId;
  try {
    userId = jwt.verify(req.cookies?.[COOKIE] ?? "", config.sessionSecret, { algorithms: ["HS256"] }).sub;
  } catch {
    fail(401, "Please sign in");
  }
  const user = await User.findById(userId);
  return user?.Active ? user : fail(401, "Please sign in");
}

/**
 * Lets a request through only for a signed-in, active account with this role. The role and the
 * account state are read from the database, so a disabled user loses access at once.
 * Trainers get req.trainer and clients get req.client: every query below is scoped by them.
 */
const requireRole = (role, config) => async (req, res, next) => {
  const user = await signedInUser(req, config);
  if (user.role !== role) fail(403, "Your account cannot do that");
  req.user = user;
  if (role === "TRAINER") req.trainer = (await Trainer.findOne({ User: user._id })) ?? fail(403, "No trainer profile");
  if (role === "CLIENT") req.client = (await Client.findOne({ User: user._id })) ?? fail(403, "No client profile");
  next();
};

module.exports = { startSession, endSession, signedInUser, requireRole };
