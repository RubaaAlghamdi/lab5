// script.js

// ── Data ────────────────────────────────────────
const players = [
  { name: "Joel Embiid",             team: "PHI", points: 33.0, rebounds: 10.8, assists: 5.7 },
  { name: "Jalen Brunson",           team: "NYK", points: 32.4, rebounds: 3.3,  assists: 7.5 },
  { name: "Shai Gilgeous-Alexander", team: "OKC", points: 30.1, rebounds: 5.5,  assists: 6.2 },
  { name: "Luka Dončić",            team: "DAL", points: 33.9, rebounds: 9.2,  assists: 9.8 },
  { name: "Giannis Antetokounmpo",   team: "MIL", points: 30.4, rebounds: 11.5, assists: 6.5 },
  { name: "Tyrese Maxey",           team: "PHI", points: 29.7, rebounds: 3.7,  assists: 6.2 },
  { name: "Donovan Mitchell",       team: "CLE", points: 26.6, rebounds: 5.1,  assists: 6.1 },
  { name: "Jayson Tatum",           team: "BOS", points: 26.9, rebounds: 8.1,  assists: 4.9 },
  { name: "Kevin Durant",           team: "PHX", points: 27.1, rebounds: 6.6,  assists: 4.0 },
  { name: "LeBron James",           team: "LAL", points: 25.7, rebounds: 7.3,  assists: 8.3 },
];

// ── State ───────────────────────────────────────
let sortCol    = "points";
let sortDir    = "desc";
let searchTerm = "";
let teamFilter = "ALL";

// ── DOM refs ────────────────────────────────────
const tableBody   = document.getElementById("tableBody");
const searchInput = document.getElementById("searchInput");
const teamSelect  = document.getElementById("teamFilter");
const darkToggle  = document.getElementById("darkToggle");

// ── Populate team dropdown ───────────────────────
[...new Set(players.map(p => p.team))].sort().forEach(t => {
  const opt = document.createElement("option");
  opt.value = t;
  opt.textContent = t;
  teamSelect.appendChild(opt);
});

// ── Filter & sort helpers ───────────────────────
function getFiltered() {
  return players.filter(p => {
    const s = searchTerm.toLowerCase();
    const matchSearch = p.name.toLowerCase().includes(s) ||
                        p.team.toLowerCase().includes(s);
    const matchTeam = teamFilter === "ALL" || p.team === teamFilter;
    return matchSearch && matchTeam;
  });
}

function getSorted(data) {
  return [...data].sort((a, b) => {
    let va = a[sortCol], vb = b[sortCol];
    if (typeof va === "string") {
      va = va.toLowerCase(); vb = vb.toLowerCase();
      return sortDir === "asc" ? va.localeCompare(vb) : vb.localeCompare(va);
    }
    return sortDir === "asc" ? va - vb : vb - va;
  });
}

// ── Render table ────────────────────────────────
function render() {
  const data = getSorted(getFiltered());
  tableBody.innerHTML = "";

  if (!data.length) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 5;
    td.textContent = "No players found.";
    tr.appendChild(td);
    tableBody.appendChild(tr);
    return;
  }

  data.forEach(player => {
    const tr = document.createElement("tr");

    [player.name, player.team,
     player.points.toFixed(1),
     player.rebounds.toFixed(1),
     player.assists.toFixed(1)]
    .forEach(val => {
      const td = document.createElement("td");
      td.textContent = val;
      tr.appendChild(td);
    });

    // mouseover event
    tr.addEventListener("mouseover", () => {
      tr.style.cursor = "pointer";
    });

    tableBody.appendChild(tr);
  });

  // Update sort indicators on headers
  document.querySelectorAll("th[data-col]").forEach(th => {
    const col = th.dataset.col;
    th.classList.toggle("sorted", col === sortCol);
    th.textContent = th.textContent.replace(/ [↕↑↓]$/, "");
    th.textContent += col === sortCol
      ? (sortDir === "asc" ? " ↑" : " ↓") : " ↕";
  });
}

// ── Event listeners ─────────────────────────────

// 1. Search input
searchInput.addEventListener("input", e => {
  searchTerm = e.target.value;
  render();
});

// 2. Team filter dropdown
teamSelect.addEventListener("change", e => {
  teamFilter = e.target.value;
  render();
});

// 3. Column header sort (click)
document.querySelectorAll("th[data-col]").forEach(th => {
  th.addEventListener("click", () => {
    const col = th.dataset.col;
    if (sortCol === col) {
      sortDir = sortDir === "asc" ? "desc" : "asc";
    } else {
      sortCol = col;
      sortDir = col === "name" || col === "team" ? "asc" : "desc";
    }
    render();
  });
});

// 4. Dark mode toggle (click)
darkToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// ── Initial render ──────────────────────────────
render();
