const STAGES = {
  "Red Riddler": { c: "var(--red)", full: "Dewar's Red Riddler", short: "Red Riddler" },
  "Corona Striker": { c: "var(--corona)", full: "Corona Striker", short: "Corona" },
  "Dragon": { c: "var(--dragon)", full: "The Dragon", short: "Dragon" },
  "Big Trees": { c: "var(--trees)", full: "The Big Trees", short: "Big Trees" },
};
const STAGE_ORDER = Object.keys(STAGES);
const FEST = { 5: "2026-12-05", 6: "2026-12-06" };
const T0 = 14 * 60, T1 = 22 * 60; // grid 2 PM – 10 PM

const GREENER = [
  ["2:00", "Nature Science Museum photo exhibits · kids face painting", [5, 6]],
  ["3:00", "Intuitive Music Exploration × Xenkat", [5, 6]],
  ["3:00", "Vinyl Tides × Lunasole", [6]],
  ["4:00", "Go With The Flow × Looroo Club", [5]],
  ["4:00", "Where The River Grows × Looroo Club", [6]],
  ["4:30", "Flow Zon × Lunasole", [5, 6]],
  ["4:30", "Ukulele workshop × Kadence", [5, 6]],
  ["5:30", "Darbuka workshop × Kadence", [5, 6]],
];

const LS = "echoes-picks-v1";
const todayISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const festDayToday = +Object.keys(FEST).find((k) => FEST[k] === todayISO()) || null;

const qs = new URLSearchParams(location.search);
const state = {
  day: +(qs.get("day") || festDayToday || localStorage.getItem("echoes-day") || 5),
  view: qs.get("view") || localStorage.getItem("echoes-view") || "grid",
  filter: "all",
  picks: JSON.parse(localStorage.getItem(LS) || "{}"),
  queue: [],
  current: null, // { actKey, uri }
};

const $ = (s) => document.querySelector(s);
const fmt = (m) => { const h = Math.floor(m / 60), mm = m % 60; return `${h > 12 ? h - 12 : h}:${String(mm).padStart(2, "0")}`; };
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const save = () => localStorage.setItem(LS, JSON.stringify(state.picks));
const byKey = Object.fromEntries(ACTS.map((a) => [a.key, a]));
const isPicked = (k) => ["must", "maybe"].includes(state.picks[k]);
const nowMin = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
const playables = (act) => act.artists.filter((x) => x.track).map((x) => `spotify:track:${x.track.id}`);

function clashes() {
  const out = new Set(), picked = ACTS.filter((a) => isPicked(a.key));
  for (const a of picked) for (const b of picked)
    if (a !== b && a.day === b.day && a.start < b.end && b.start < a.end) out.add(a.key);
  return out;
}
const passes = (a) => state.filter === "picks" ? isPicked(a.key) : state.filter === "unrated" ? !state.picks[a.key] : true;

/* ---------------- render ---------------- */
function render() {
  document.querySelectorAll("#days button").forEach((b) => b.classList.toggle("on", +b.dataset.day === state.day));
  document.querySelectorAll("#views button").forEach((b) => b.classList.toggle("on", b.dataset.view === state.view));
  const dayActs = ACTS.filter((a) => a.day === state.day);
  const counts = { all: dayActs.length, picks: dayActs.filter((a) => isPicked(a.key)).length, unrated: dayActs.filter((a) => !state.picks[a.key]).length };
  document.querySelectorAll("#filters button").forEach((b) => {
    b.classList.toggle("on", b.dataset.f === state.filter);
    b.innerHTML = `${b.dataset.label}<span class="n">${counts[b.dataset.f]}</span>`;
  });
  document.documentElement.style.setProperty("--hdr", $(".top").offsetHeight + "px");

  const visible = dayActs.filter(passes).sort((a, b) => a.start - b.start || STAGE_ORDER.indexOf(a.stage) - STAGE_ORDER.indexOf(b.stage));
  state.queue = visible.filter((a) => playables(a).length).map((a) => a.key);
  $("#main").innerHTML = state.view === "grid" ? gridHTML(dayActs) : listHTML(visible);
  renderNow();
  renderExtras();
}

function gridHTML(acts) {
  const H = (T1 - T0) / 60;
  const px = (m) => `calc(var(--hour) * ${(m - T0) / 60})`;
  let lines = "", axis = "";
  for (let m = T0; m <= T1; m += 30) {
    lines += `<div class="tt-hline ${m % 60 ? "half" : ""}" style="top:${px(m)}"></div>`;
    if (m % 60 === 0) axis += `<span style="top:${px(m)}">${fmt(m).replace(":00", "")}${m === T0 ? "pm" : ""}</span>`;
  }
  const live = festDayToday === state.day ? nowMin() : -1;
  const cols = STAGE_ORDER.map((st) => {
    const cards = acts.filter((a) => a.stage === st).map((a) => {
      const pick = state.picks[a.key] || "";
      const can = playables(a).length > 0;
      const dim = !passes(a) ? "skip" : "";
      const cls = [pick, dim, can ? "" : "nospot", state.current?.actKey === a.key ? "playing" : "", live >= a.start && live < a.end ? "live" : ""].join(" ");
      return `<div class="slot ${cls}" role="button" data-act="${a.key}" style="--c:${STAGES[st].c};top:calc(${px(a.start)} + 2px);height:calc(var(--hour) * ${(a.end - a.start) / 60} - 4px)">
        <span class="nm">${esc(a.short || a.title)}</span>
        <span class="tm">${fmt(a.start)}–${fmt(a.end)}</span>
        <span class="icn">${can ? (state.current?.actKey === a.key ? "♪ playing" : "▶") : "↗ YT"}</span>
        <button class="heart" data-heart="${a.key}" aria-label="pick">${pick === "must" ? "♥" : pick === "maybe" ? "?" : "♡"}</button>
      </div>`;
    }).join("");
    return `<div class="tt-col">${cards}</div>`;
  }).join("");
  return `<div class="tt">
    <div class="tt-head"><div></div>${STAGE_ORDER.map((s) => `<div style="--c:${STAGES[s].c}"><i></i>${STAGES[s].short}</div>`).join("")}</div>
    <div class="tt-body" style="height:calc(var(--hour) * ${H})">
      <div class="tt-axis">${axis}</div>${cols}${lines}<div class="now" id="now" hidden><span></span></div>
    </div></div>`;
}

function listHTML(acts) {
  if (!acts.length) return `<div class="empty">${state.filter === "picks" ? "No picks yet. Tap ♡ on an act." : "All rated 🎉"}</div>`;
  const cl = clashes();
  let html = `<div class="list">`, last = null;
  for (const a of acts) {
    const hr = Math.floor(a.start / 60);
    if (hr !== last) { html += `<div class="hr">${fmt(hr * 60).replace(":00", "")} PM</div>`; last = hr; }
    const pick = state.picks[a.key] || "";
    const can = playables(a).length > 0;
    const playing = state.current?.actKey === a.key;
    const trk = a.artists.find((x) => x.track)?.track;
    const sub = trk ? `♪ ${trk.title}` : a.artists[0].note;
    html += `<div class="row ${pick} ${playing ? "playing" : ""}" data-act="${a.key}" role="button" style="--c:${STAGES[a.stage].c}">
      <div class="pl ${can ? "" : "off"}">${can ? (playing ? "♪" : "▶") : "YT"}</div>
      <div class="info">
        <div class="t">${esc(a.title)}</div>
        <div class="s"><b>${STAGES[a.stage].short}</b> · ${fmt(a.start)}–${fmt(a.end)}${cl.has(a.key) ? ` · <span class="clash">clash</span>` : ""} · ${esc(sub)}</div>
      </div>
      <div class="rate">
        <button data-r="must" class="${pick === "must" ? "on" : ""}">♥</button>
        <button data-r="maybe" class="${pick === "maybe" ? "on" : ""}">?</button>
        <button data-r="skip" class="${pick === "skip" ? "on" : ""}">✕</button>
      </div></div>`;
  }
  return html + "</div>";
}

function renderNow() {
  const el = $("#now");
  if (!el) return;
  const m = nowMin();
  if (m < T0 || m > T1) { el.hidden = true; return; }
  el.hidden = false;
  el.style.top = `calc(var(--hour) * ${(m - T0) / 60})`;
  const live = festDayToday === state.day;
  el.classList.toggle("preview", !live);
  el.querySelector("span").textContent = fmt(m);
  el.title = live ? "Live now" : "Current time (preview — not a festival day)";
}

function renderExtras() {
  const cl = clashes();
  const plan = ACTS.filter((a) => a.day === state.day && isPicked(a.key)).sort((a, b) => a.start - b.start);
  $("#extras").innerHTML = `
    ${plan.length ? `<details open><summary>Your Dec ${state.day} plan · ${plan.length}${cl.size ? ` · <span style="color:var(--must)">clashes</span>` : ""}</summary><ul>
      ${plan.map((a) => `<li><span>${fmt(a.start)}</span>${state.picks[a.key] === "must" ? "♥" : "?"} ${esc(a.title)} · ${STAGES[a.stage].short}${cl.has(a.key) ? ` <b style="color:var(--must)">⚠</b>` : ""}</li>`).join("")}
    </ul></details>` : ""}
    <details><summary>🌱 The Greener Side · workshops</summary><ul>
      ${GREENER.filter((g) => g[2].includes(state.day)).map((g) => `<li><span>${g[0]}</span>${esc(g[1])}</li>`).join("")}
    </ul></details>
    <p class="legend">Tap an act to play its top Spotify track. ♡ cycles ♥ must → ? maybe → none. Log in at open.spotify.com in this browser for full tracks instead of previews. ↗ = not on Spotify (opens YouTube).</p>
    <div class="acts"><button id="exportBtn">Copy plan</button><button id="resetBtn">Reset picks</button></div>
    <p class="credit">Made with ♥ by <a href="https://github.com/regalstreak" target="_blank" rel="noopener">regalstreak</a></p>`;
}

/* ---------------- Spotify player ---------------- */
let controller = null, api = null, advancing = false;
window.onSpotifyIframeApiReady = (IFrameAPI) => { api = IFrameAPI; };

function mount(uri) {
  const host = document.createElement("div");
  $("#embed").replaceChildren(host);
  api.createController(host, { uri, width: "100%", height: 80 }, (c) => {
    controller = c;
    c.addListener("ready", () => c.play());
    c.addListener("playback_update", (e) => {
      const { isPaused, position, duration } = e.data;
      if (!isPaused && duration > 0 && position >= duration - 800 && !advancing) {
        advancing = true; setTimeout(() => (advancing = false), 3000); step(1);
      }
    });
  });
}

function playAct(key) {
  const a = byKey[key];
  const uris = playables(a);
  if (!uris.length) { window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(a.title + " music")}`, "_blank"); return; }
  // tapping the same multi-artist act cycles through its artists
  let uri = uris[0];
  if (state.current?.actKey === key && uris.length > 1) uri = uris[(uris.indexOf(state.current.uri) + 1) % uris.length];
  state.current = { actKey: key, uri };
  $("#dock").hidden = false;
  if (controller) { controller.loadUri(uri); controller.play(); }
  else if (api) mount(uri);
  else { const id = uri.split(":")[2]; $("#embed").innerHTML = `<iframe src="https://open.spotify.com/embed/track/${id}" width="100%" height="80" allow="autoplay; encrypted-media"></iframe>`; }
  render();
}

function step(dir) {
  const q = state.queue; if (!q.length) return;
  let i = q.indexOf(state.current?.actKey);
  i = i === -1 ? 0 : (i + dir + q.length) % q.length;
  state.current = null; playAct(q[i]);
}

/* ---------------- events ---------------- */
document.querySelectorAll("#filters button").forEach((b) => (b.dataset.label = b.textContent));

document.addEventListener("click", (e) => {
  const t = e.target;
  let el;
  if ((el = t.closest("#days button"))) { state.day = +el.dataset.day; localStorage.setItem("echoes-day", state.day); render(); scrollTo({ top: 0 }); return; }
  if ((el = t.closest("#views button"))) { state.view = el.dataset.view; localStorage.setItem("echoes-view", state.view); render(); return; }
  if ((el = t.closest("#filters button"))) { state.filter = el.dataset.f; render(); return; }
  if ((el = t.closest("[data-heart]"))) {
    const k = el.dataset.heart, cur = state.picks[k];
    const next = { undefined: "must", must: "maybe", maybe: undefined, skip: "must" }[cur];
    next ? (state.picks[k] = next) : delete state.picks[k];
    save(); render(); return;
  }
  if ((el = t.closest(".rate button"))) {
    const k = el.closest("[data-act]").dataset.act;
    state.picks[k] === el.dataset.r ? delete state.picks[k] : (state.picks[k] = el.dataset.r);
    save(); render(); return;
  }
  if ((el = t.closest("[data-act]"))) { playAct(el.dataset.act); return; }
  if (t.id === "resetBtn" && confirm("Clear all picks?")) { state.picks = {}; save(); render(); return; }
  if (t.id === "exportBtn") exportPlan();
});

$("#nextBtn").onclick = () => step(1);
$("#closeBtn").onclick = () => { controller?.pause?.(); $("#dock").hidden = true; state.current = null; render(); };

async function exportPlan() {
  const cl = clashes();
  const text = "Echoes of Earth plan\n\n" + [5, 6].map((d) => {
    const acts = ACTS.filter((a) => a.day === d && isPicked(a.key)).sort((a, b) => a.start - b.start);
    return `Dec ${d}\n` + (acts.map((a) => `${fmt(a.start)}–${fmt(a.end)}  ${state.picks[a.key] === "must" ? "♥" : "?"} ${a.title} @ ${STAGES[a.stage].full}${cl.has(a.key) ? " ⚠" : ""}`).join("\n") || "(nothing)");
  }).join("\n\n");
  try { await navigator.clipboard.writeText(text); alert("Copied!"); } catch { prompt("Copy:", text); }
}

addEventListener("resize", () => document.documentElement.style.setProperty("--hdr", $(".top").offsetHeight + "px"));
setInterval(() => { state.view === "grid" && festDayToday === state.day ? render() : renderNow(); }, 60_000);

render();
if (state.view === "grid" && festDayToday && $("#now") && !$("#now").hidden) $("#now").scrollIntoView({ block: "center" });
