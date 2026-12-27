/** Monday 00:00 UTC of the week holding this moment: the key of a weekly check-in. */
function weekStart(moment = new Date()) {
  const day = new Date(Date.UTC(moment.getUTCFullYear(), moment.getUTCMonth(), moment.getUTCDate()));
  day.setUTCDate(day.getUTCDate() - ((day.getUTCDay() + 6) % 7));
  return day;
}

module.exports = { weekStart };
