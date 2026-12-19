// Pass the archived /outages HTML for the same report as sample.js.
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { load } = require("cheerio");
const { sample, reportDate } = require("./sample.js");
const { date } = require("./records.js");

const source = load(readFileSync(process.argv[2], "utf8"));
const board = load(readFileSync(__dirname + "/board.html", "utf8"));
assert(source("main").text().includes(date(reportDate)));
const original = source("#schedule tbody tr").toArray();
const rendered = board("#rows details").toArray();
assert.equal(original.length, sample.length);
let i = 0;
for (const [index, tr] of original.entries()) {
  const row = sample[index];
  const cells = source(tr).find("td,th");
  assert.equal(cells.eq(0).text().replace("Unit ", " · Unit "), row.name);
  if (row.current) {
    assert.equal(cells.eq(1).text(), "In outage");
    continue;
  }
  // Compare display text directly. Parsing calendar dates as local midnight
  // can move a date backwards when converting to UTC during summer time.
  const label = cells.eq(1).text();
  const start = date(row.start, row.start.slice(0, 4) !== row.end.slice(0, 4));
  assert.equal(start + " to " + date(row.end), label, row.name);
  const summary = board(rendered[i++]).find("summary");
  assert.equal(summary.find("strong").text(), row.name);
  assert.equal(
    summary.find(".date").text(),
    label.replace(" to ", " – "),
    row.name,
  );
}
assert.equal(i, rendered.length);
console.log(
  "Verified",
  original.length,
  "unit names and",
  i,
  "forecast ranges.",
);
