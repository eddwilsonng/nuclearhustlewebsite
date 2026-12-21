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
const boundary = (i, block = period) =>
  new Date(Date.UTC(2027, 4 * (block - 1) + i, 1)).toISOString().slice(0, 10);
function band(r, duration) {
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
    "Possible start · " +
    windowText(r) +
    (r.start < boundary(0) ? " · Starts earlier" : "") +
    (r.end >= boundary(4) ? " · Continues later" : "") +
    (duration ? "<br>" + duration : "") +
    "</span></span>"
  );
}
const filterToggle = el("filterToggle");
filterToggle.onclick = () => {
  filterToggle.setAttribute(
    "aria-expanded",
    filterToggle.getAttribute("aria-expanded") !== "true",
  );
  updateFilters();
};
function updateFilters() {
  const selected = ["state", "operator"]
    .map((k) => el(k).value)
    .filter(Boolean);
  const expanded = filterToggle.getAttribute("aria-expanded") === "true";
  filterToggle.textContent =
    "Filters" +
    (selected.length ? " (" + selected.length + ")" : "") +
    (expanded ? " −" : " +");
  el("reset").hidden = !fields.some((k) => el(k).value);
}
const inBlock = (r, block) =>
  r.start < boundary(4, block) && r.end >= boundary(0, block);
const blockName = (block) =>
  month(boundary(0, block)) + " – " + month(boundary(3, block), true);
const plural = (n) => (n === 1 ? " forecast" : " forecasts");
const rows = el("rows");
const dateRows = [...rows.children];
const currentRows = [...el("active").children];
const byName = new Map(sample.map((r) => [r.name, r]));
const recordFor = (node) =>
  byName.get(node.querySelector("strong").textContent);
let matching = [];
function reveal() {
  const visible = new Set(matching.slice(0, limit));
  let heading;
  for (const node of dateRows) {
    if (node.classList.contains("month")) {
      heading = node;
      heading.hidden = true;
    } else {
      node.hidden = !visible.has(recordFor(node));
      if (!node.hidden) heading.hidden = false;
    }
  }
  el("more").hidden = limit >= matching.length;
  el("more").textContent =
    "Show " + Math.max(0, Math.min(10, matching.length - limit)) + " more ↓";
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
  for (const node of currentRows)
    node.hidden = !current.includes(recordFor(node));
  el("now").hidden = !current.length;
  const future = filtered.filter((r) => !r.current);
  matching = future.filter((r) => !chart || inBlock(r, period));
  if (!future.length && current.length) el("now").open = true;
  updateFilters();
  el("list").setAttribute("aria-pressed", !chart);
  el("timeline").setAttribute("aria-pressed", chart);
  el("period").hidden = !chart;
  el("prev").disabled = period === 0;
  el("next").disabled = period === 6;
  el("range").textContent = blockName(period);
  el("hint").hidden = !chart;
  rows.classList.toggle("chart", chart);
  if (chart) {
    rows.innerHTML = listings(matching, band);
    el("more").hidden = true;
  } else {
    if (rows.firstElementChild !== dateRows[0])
      rows.replaceChildren(...dateRows);
    reveal();
  }
  const empty = el("empty");
  empty.hidden = matching.length > 0;
  if (!matching.length) {
    if (future.length) {
      const nearest = Array.from({ length: 7 }, (_, i) => i)
        .sort((a, b) => Math.abs(a - period) - Math.abs(b - period))
        .find((block) => future.some((r) => inBlock(r, block)));
      empty.innerHTML =
        "<p>" +
        future.length +
        plural(future.length) +
        ' outside these months.</p><button class="action" id="jump">Show ' +
        blockName(nearest) +
        " →</button>";
      el("jump").onclick = () => {
        period = nearest;
        render();
        el("timeline").focus();
      };
    } else {
      empty.textContent = current.length
        ? "Matching units are in outage. See the current report above or alongside the schedule."
        : "No matching units. Try a different plant or clear the filters.";
    }
  }
  syncView();
}
function syncView() {
  const n = matching.length;
  const count = chart || n <= limit ? n : limit + " of " + n;
  el("count").textContent = count + plural(n) + (chart ? " in view" : "");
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
  if (!event.target.closest(".actions a, #siblings a")) return;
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
    !el("plant").open &&
    filterToggle.offsetWidth &&
    filterToggle.getAttribute("aria-expanded") === "true"
  ) {
    filterToggle.click();
    filterToggle.focus();
    return;
  }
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
  reveal();
  syncView();
  rows.querySelectorAll("details:not([hidden]) summary")[i].focus();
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
  const selected = recordFor(target.closest("details"));
  const units = sample
    .filter((r) => r.href === target.dataset.plant)
    .sort(
      (a, b) =>
        Number(b === selected) - Number(a === selected) ||
        a.name.localeCompare(b.name),
    );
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
          "<article>" +
          (r === selected ? "<small>Selected unit</small>" : "") +
          "<strong>" +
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
            : "Possible start · " +
              windowText(r) +
              (r.typical ? "<br>Typical length · " + r.typical.slice(1) : "")) +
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

document.body.classList.add("enhanced");
