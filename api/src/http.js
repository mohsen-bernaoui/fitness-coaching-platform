const { isValidObjectId } = require("mongoose");

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const fail = (status, message) => {
  throw new HttpError(status, message);
};

/** Copies only the named fields, so a request body can never set anything else. */
const pick = (source, fields) =>
  Object.fromEntries(fields.filter((field) => source?.[field] !== undefined).map((field) => [field, source[field]]));

/** A route parameter or body value that must be a database id. */
const id = (value) => (typeof value === "string" && isValidObjectId(value) ? value : fail(400, "Invalid id"));

const idList = (value) => {
  if (value === undefined) return [];
  if (!Array.isArray(value)) fail(400, "Expected a list of ids");
  return [...new Set(value.map(id))];
};

/** Turns thrown errors into JSON without leaking internals. */
function errorHandler(error, req, res, next) {
  let status = error.status ?? 500;
  let message = error.message;
  if (error.name === "ValidationError" || error.name === "CastError" || error.name === "StrictModeError") status = 400;
  if (error.code === 11000) {
    status = 409;
    message = `That ${Object.keys(error.keyPattern ?? {})[0] ?? "value"} is already in use`;
  }
  if (status >= 500) {
    console.error(error);
    message = "Something went wrong";
  }
  res.status(status).json({ success: false, message });
}

module.exports = { HttpError, fail, pick, id, idList, errorHandler };
