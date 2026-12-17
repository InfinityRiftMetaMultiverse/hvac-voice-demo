const views = {
  "hvac-voice": [
    "Service calls",
    "Call confidence",
    "#55e1bb",
    "Calls",
    "Compare the time request with a safety escalation.",
  ],
};
function instrument(p, k, selected = -1) {
  const [title, label, a] = views[p.slug],
    st = {},
    rs = p.rows,
    results = rs.map((r) => p.f(r, k, st)),
    ink = "#e7eef6",
    muted = "#9aafbf",
    tone = (i) =>
      ({ auto: a, block: "#ff918c", review: "#ffd887" })[results[i].r];
  const text = (x, y, t, c = ink, z = 13, anchor = "start") =>
      `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${z}" fill="${c}">${t}</text>`,
    line = (x, y, u, v, c = muted, w = 1, d = "") =>
      `<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}" stroke-linecap="round"/>`,
    box = (x, y, w, h, c = a, r = 4) =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`,
    dot = (x, y, r, c = a) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,
    each = (f) =>
      rs
        .map((r, i) => {
          let y = 30 + 34 * i;
          return `<g data-point="${i}" opacity="${selected < 0 || i === selected ? 1 : 0.54}">${f(r, i, y)}</g>`;
        })
        .join(""),
    arc = (x, y, v, r = 25) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${a}" stroke-width="6" transform="rotate(-90 ${x} ${y})" pathLength="100" stroke-dasharray="${v} 100"/>`;
  let art = "";

  art =
    each(
      (r, i, y) =>
        text(8, y + 4, r.id) +
        Array.from({ length: 48 }, (_, j) => {
          let h =
            2 + 19 * Math.abs(Math.cos(j * 0.39 + i) * Math.sin(j * 1.9 + i));
          return box(
            76 + j * 5,
            y - h / 2,
            2.6,
            h,
            j < r.c * 0.48 ? tone(i) : "#334554",
            1,
          );
        }).join("") +
        text(330, y + 4, r.c + "%", tone(i)),
    ) + line(76 + 2.4 * k, 10, 76 + 2.4 * k, 180, ink, 1, "3 4");
  return `<svg viewBox="0 0 380 194" role="img" aria-label="${label}">${art}</svg>`;
}
