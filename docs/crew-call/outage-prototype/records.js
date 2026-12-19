const date = (v, year = true) =>
  new Date(v).toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
    year: year ? "numeric" : undefined,
  });
const month = (v, long = false) =>
  new Date(v).toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: long ? "long" : "short",
    year: long ? "numeric" : undefined,
  });
const windowText = (r) =>
  date(r.start, r.start.slice(0, 4) !== r.end.slice(0, 4)) +
  " – " +
  date(r.end);
function detail(r) {
  const jobs = "/jobs/" + r.state.toLowerCase().replaceAll(" ", "-");
  const explanation = r.current
    ? "Started " +
      date(r.current[0]) +
      ". Typically " +
      r.current[2] +
      " days. " +
      (r.current[1] > r.current[2]
        ? "Past the usual length. Return unknown."
        : "Estimated return around Jan 3, 2027.")
    : "Last refueling start: " + r.last + " · Cycle: " + r.cycle + ".";
  return (
    '<div class="detail"><p>' +
    explanation +
    "</p><p>Reported output · " +
    r.units.join(" / ") +
    '</p><div class="actions"><button data-plant="' +
    r.href +
    '" aria-haspopup="dialog">Plant details →</button><a href="' +
    jobs +
    '">All ' +
    r.state +
    ' jobs →</a></div><span class="meta">Statewide listings may include other sites.</span></div>'
  );
}
function site(r) {
  return (
    "<span><strong>" +
    r.name +
    '</strong><span class="meta">' +
    r.location +
    " · " +
    r.operator +
    "</span></span>"
  );
}
function active(r) {
  return (
    '<details class="units"><summary><span><strong>' +
    r.name +
    '</strong><span class="meta">' +
    r.location +
    " · Day " +
    r.current[1] +
    '</span><span class="meta">0% power · Likely refueling</span></span></summary>' +
    detail(r) +
    "</details>"
  );
}
function row(r, timelineBand) {
  const duration = r.typical ? "Typically " + r.typical.slice(1) : "";
  const when =
    '<span><span class="date">' +
    windowText(r) +
    '</span><span class="meta">' +
    duration +
    "</span></span>";
  return (
    '<details class="units"><summary>' +
    (timelineBand ? site(r) + timelineBand(r) : when + site(r)) +
    "</summary>" +
    (timelineBand ? '<p class="detail">' + duration + "</p>" : "") +
    detail(r) +
    "</details>"
  );
}

function listings(records, timelineBand, limit = Infinity) {
  let group = "";
  return records
    .map((r, i) => {
      const label = month((Date.parse(r.start) + Date.parse(r.end)) / 2, true);
      const heading =
        !timelineBand && group !== label
          ? '<div class="month">' + label + " · Forecasts</div>"
          : "";
      group = label;
      const html = heading + row(r, timelineBand);
      return i < limit
        ? html
        : html
            .replace("<details ", "<details hidden ")
            .replace('<div class="month"', '<div hidden class="month"');
    })
    .join("\n");
}
if (typeof module !== "undefined") module.exports = { date, active, listings };
