const el = (id) => document.getElementById(id);
const paths = {
  menu: "M3 6h18M3 12h18M3 18h18",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",
  activity: "M2 12h5l3-9 4 18 3-9h5",
  list: "M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5",
  timeline: "M3 5h9v3H3zM9 12h12v3H9zM4 19h10",
  share:
    "M10 14a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2M14 10a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2",
  prev: "M15 5l-7 7 7 7",
  next: "M9 5l7 7-7 7",
};
for (const item of document.querySelectorAll("[data-icon]"))
  item.insertAdjacentHTML(
    "afterbegin",
    '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' +
      paths[item.dataset.icon] +
      '"/></svg>',
  );
const params = new URLSearchParams(location.search);
const fields = ["q", "state", "operator"];
for (const key of fields) {
  if (key !== "q")
    for (const value of [...new Set(sample.map((r) => r[key]))].sort())
      el(key).add(new Option(value, value));
  el(key).value = params.get(key) || "";
  el(key).oninput = () => {
    limit = 10;
    render();
  };
}
let chart = params.get("view") === "timeline";
let period = /^[0-6]$/.test(params.get("period"))
  ? Number(params.get("period"))
  : 1;
let limit = Math.max(10, Math.min(100, parseInt(params.get("limit")) || 10));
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
const boundary = (i) =>
  new Date(Date.UTC(2027, 4 * (period - 1) + i, 1)).toISOString().slice(0, 10);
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
function band(r) {
  // Equal-width months, with the final day included.
  function position(day) {
    const d = new Date(day),
      y = d.getUTCFullYear(),
      m = d.getUTCMonth();
    const days = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    return Math.min(
      100,
      Math.max(
        0,
        25 *
          ((y - 2027) * 12 +
            m -
            4 * (period - 1) +
            (d.getUTCDate() - 1) / days),
      ),
    );
  }
  const left = position(r.start),
    right = 100 - position(Date.parse(r.end) + 86400000);
  return (
    '<span><span aria-hidden="true" class="scale">' +
    [0, 1, 2, 3]
      .map((i) => "<span>" + month(boundary(i)) + "</span>")
      .join("") +
    '</span><span class="track" aria-hidden="true"><i></i><i></i><i></i><i></i><b style="left:' +
    left +
    "%;right:" +
    right +
    '%"></b></span><span class="meta">' +
    windowText(r) +
    (r.start < boundary(0) ? " · Starts earlier" : "") +
    (r.end >= boundary(4) ? " · Continues later" : "") +
    "</span></span>"
  );
}
function row(r) {
  const duration = r.typical ? "Typically " + r.typical.slice(1) : "";
  const when =
    '<span><span class="date">' +
    windowText(r) +
    '</span><span class="meta">' +
    duration +
    "</span></span>";
  return (
    '<details class="units"><summary>' +
    (chart ? site(r) + band(r) : when + site(r)) +
    "</summary>" +
    (chart ? '<p class="detail">' + duration + "</p>" : "") +
    detail(r) +
    "</details>"
  );
}
function render() {
  const query = el("q").value.trim().toLowerCase().split(/\s+/);
  const filtered = sample.filter(
    (r) =>
      ["state", "operator"].every(
        (k) => !el(k).value || r[k] === el(k).value,
      ) &&
      query.every((q) =>
        [r.name, r.location, r.operator, r.state]
          .join(" ")
          .toLowerCase()
          .includes(q),
      ),
  );
  const current = filtered.filter((r) => r.current);
  el("n").textContent = current.length;
  el("active").innerHTML =
    current.map(active).join("") || "<p>No matching outages in progress.</p>";
  const future = filtered.filter((r) => !r.current);
  const matching = future.filter(
    (r) => !chart || (r.start < boundary(4) && r.end >= boundary(0)),
  );
  el("count").textContent =
    matching.length +
    " forecast" +
    (matching.length === 1 ? "" : "s") +
    " · " +
    current.length +
    " in outage";
  el("reset").hidden =
    filtered.length === sample.length && !fields.some((k) => el(k).value);
  el("list").setAttribute("aria-pressed", !chart);
  el("timeline").setAttribute("aria-pressed", chart);
  el("period").hidden = !chart;
  el("prev").disabled = period === 0;
  el("next").disabled = period === 6;
  el("range").textContent =
    month(boundary(0)) + " – " + month(boundary(3), true);
  el("hint").textContent = chart
    ? "Stripes show possible start dates. Each bar covers the uncertainty in the forecast."
    : "Grouped by the midpoint of each start window. Confirm dates before travel.";
  const rows = el("rows");
  rows.classList.toggle("chart", chart);
  let result = "",
    group = "";
  for (const r of matching.slice(0, chart ? matching.length : limit)) {
    const label = month((Date.parse(r.start) + Date.parse(r.end)) / 2, true);
    if (!chart && group !== label) {
      result += '<div class="month">' + label + " · Forecasts</div>";
      group = label;
    }
    result += row(r);
  }
  rows.innerHTML =
    result ||
    (future.length
      ? '<p>No windows in these months.</p><button class="action" id="jump">Jump to first match</button>'
      : current.length
        ? "<p>Only outages in progress match. See “In outage” for details.</p>"
        : "<p>No units match. Try a different plant or clear the filters.</p>");
  if (el("jump"))
    el("jump").onclick = () => {
      period = 0;
      while (period < 6 && future.every((r) => r.start >= boundary(4)))
        period++;
      render();
      el("timeline").focus();
    };
  el("more").hidden = chart || limit >= matching.length;
  el("more").textContent =
    "Show " + Math.min(10, matching.length - limit) + " more ↓";
  const url = new URL(location.href);
  url.search = "";
  for (const key of fields)
    if (el(key).value) url.searchParams.set(key, el(key).value);
  if (chart) {
    url.searchParams.set("view", "timeline");
    url.searchParams.set("period", period);
  }
  if (limit > 10) url.searchParams.set("limit", limit);
  history.replaceState(null, "", url);
}
const saved = history.state;
el("now").open = saved?.currentOpen ?? innerWidth > 1000;
document.addEventListener("click", (event) => {
  if (!event.target.closest(".actions a")) return;
  const open = [...document.querySelectorAll(".units[open] strong")].map(
    (item) => item.textContent,
  );
  history.replaceState(
    { open, currentOpen: el("now").open },
    "",
    location.href,
  );
});
el("menu").onclick = () =>
  el("menu").setAttribute(
    "aria-expanded",
    el("menu").getAttribute("aria-expanded") !== "true",
  );
document.onkeydown = (e) => {
  if (
    e.key === "Escape" &&
    el("menu").getAttribute("aria-expanded") === "true"
  ) {
    el("menu").click();
    el("menu").focus();
  }
};
el("reset").onclick = () => {
  for (const key of fields) el(key).value = "";
  limit = 10;
  render();
  el("q").focus();
};
el("list").onclick = () => {
  chart = false;
  render();
};
el("timeline").onclick = () => {
  chart = true;
  render();
};
el("prev").onclick = () => {
  period--;
  render();
};
el("next").onclick = () => {
  period++;
  render();
};
el("more").onclick = () => {
  const i = limit;
  limit += 10;
  render();
  el("rows").querySelectorAll("summary")[i].focus();
};
el("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    el("copy").lastChild.textContent = "Copied";
    setTimeout(() => (el("copy").lastChild.textContent = "Copy link"), 1800);
  } catch {
    prompt("Copy this view", location.href);
  }
};
render();

if (saved?.open) {
  for (const item of document.querySelectorAll(".units")) {
    item.open = saved.open.includes(item.querySelector("strong").textContent);
  }
}
document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-plant]");
  if (!target) return;
  const units = sample
    .filter((r) => r.href === target.dataset.plant)
    .sort((a, b) => a.name.localeCompare(b.name));
  const site = units[0];
  el("plantName").textContent = site.name.split(" · ")[0];
  el("siblings").innerHTML =
    "<p>" +
    site.location +
    " · " +
    site.operator +
    "</p><p>Reported power · " +
    site.units.join(" / ") +
    "</p>" +
    units
      .map(
        (r) =>
          "<article><strong>" +
          r.name +
          "</strong><p>" +
          (r.current
            ? "Likely refueling · Day " +
              r.current[1] +
              " of outage<br>Started " +
              date(r.current[0]) +
              ". " +
              (r.current[1] > r.current[2]
                ? "Return unknown."
                : "Estimated return around Jan 3, 2027.")
            : "Estimated start · " +
              windowText(r) +
              (r.typical ? "<br>Typically " + r.typical.slice(1) : "")) +
          "</p></article>",
      )
      .join("") +
    '<a class="action" href="/jobs/' +
    site.state.toLowerCase().replaceAll(" ", "-") +
    '">All ' +
    site.state +
    ' jobs →</a><p class="meta">Includes jobs at other sites across the state.</p>';
  el("plant").showModal();
});
