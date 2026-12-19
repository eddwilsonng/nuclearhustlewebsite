// Generate the private preview from the checked-in public report snapshot.
const { readFileSync, writeFileSync } = require("node:fs");
const { sample, reportDate } = require("./sample.js");
const { active, listings, date } = require("./records.js");
const year = Number(reportDate.slice(0, 4));
const current = sample.filter((r) => r.current);
const future = sample.filter((r) => !r.current);
const horizon = Date.parse(reportDate) + 90 * 86400000;
const values = {
  season: year + "–" + String(year + 1).slice(-2),
  iso: reportDate,
  report: date(reportDate),
  total: sample.length,
  current: current.length,
  soon: future.filter(
    (r) => (Date.parse(r.start) + Date.parse(r.end)) / 2 <= horizon,
  ).length,
  active: current.map(active).join("\n"),
  rows: listings(future),
};
const html = readFileSync(__dirname + "/board.template.html", "utf8").replace(
  /{{(\w+)}}/g,
  (_, key) => values[key],
);
writeFileSync(__dirname + "/board.html", html);
