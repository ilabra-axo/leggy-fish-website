// Engineering-owned. Progressive enhancement only: every page reads fine without it.
(function () {
  const pad = (n) => String(n).padStart(2, "0");
  const hms = (t) => { const d = new Date(t); return pad(d.getUTCHours()) + ":" + pad(d.getUTCMinutes()) + ":" + pad(d.getUTCSeconds()); };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  const clock = document.getElementById("clock");
  const board = document.querySelector("table.board[data-board]");
  const events = board ? JSON.parse(board.dataset.board || "[]") : [];

  function renderBoard() {
    if (!events.length) return;
    const now = Date.now(), step = Math.floor(now / 4000), rows = [];
    for (let i = 0; i < 7; i++) {
      const e = events[(step + i) % events.length];
      rows.push("<tr><td>" + hms(now - i * 4000 - (now % 4000)) + "</td><td>" + esc(e[0]) + '</td><td style="color:var(--mute)">' + esc(e[1]) + "</td><td>" + (i === 0 ? "now" : "relayed") + "</td></tr>");
    }
    board.tBodies[0].innerHTML = rows.join("");
  }

  function tick() { if (clock) clock.textContent = hms(Date.now()); }
  tick(); renderBoard();
  setInterval(() => { tick(); if (Date.now() % 4000 < 1000) renderBoard(); }, 1000);
})();
