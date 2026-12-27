// Measured averages from the project's reports/tables/e4_means.csv
const results = [["No rewrites", 30.4], ["Cost model", 31.9], ["Learned model", 34.1], ["Compaction", 36.2], ["Fixed Z-order", 41.3]];
document.getElementById("bars").innerHTML = results
  .map(([name, s]) => `<tr><th scope="row">${name}</th><td><div><i style="width:${(s / 41.3) * 78}%"></i>${s}</div></td></tr>`).join("");

// Break-even example: total time with and without a rewrite
const $ = (id) => document.getElementById(id), NOW = 3;
const plural = (n) => `${n} ${n === 1 ? "query" : "queries"}`;
function draw() {
  const cost = +$("cost").value, save = +$("save").value, runs = +$("runs").value;
  $("costOut").value = `${cost} seconds`; $("saveOut").value = `${save.toFixed(1)} seconds`; $("runsOut").value = plural(runs);
  const even = Math.ceil(cost / save - 1e-9), stay = NOW * runs, move = cost + (NOW - save) * runs, gain = stay - move;
  const top = Math.max(stay, move) * 1.08, x = (q) => 44 + (q / runs) * 456, y = (s) => 238 - (s / top) * 218;
  const cross = cost / save < runs ? `<circle cx="${x(cost / save)}" cy="${y(NOW * cost / save)}" r="7" fill="#f0b429" stroke="#16241d" stroke-width="2"/>` : "";
  $("plot").innerHTML = `<path d="M44 20V238H500" fill="none" stroke="#9fb0a5"/>
    <path d="M${x(0)} ${y(0)}L${x(runs)} ${y(stay)}" stroke="#d9691e" stroke-width="4" fill="none"/>
    <path d="M${x(0)} ${y(cost)}L${x(runs)} ${y(move)}" stroke="#0a7d4f" stroke-width="4" fill="none"/>${cross}
    <g font-size="16" fill="#16241d"><path d="M60 30h26" stroke="#d9691e" stroke-width="4"/><text x="94" y="35">leave it alone</text>
    <path d="M60 54h26" stroke="#0a7d4f" stroke-width="4"/><text x="94" y="59">rewrite first</text>
    <text x="500" y="264" text-anchor="end">queries run</text><text x="24" y="238" transform="rotate(-90 24 238)">total time</text></g>`;
  $("verdict").textContent = Math.abs(gain) < 0.05 ? `Exactly even after ${plural(runs)}.`
    : gain > 0 ? `Yes. It breaks even after ${plural(even)} and saves ${gain.toFixed(1)} seconds in total.`
    : `No. It needs ${plural(even)} to break even, so you lose ${(-gain).toFixed(1)} seconds.`;
}
["cost", "save", "runs"].forEach((id) => $(id).addEventListener("input", draw));
draw();
