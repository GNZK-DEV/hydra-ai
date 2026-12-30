const p = new URLSearchParams(location.search);
const w = Math.max(320, Math.min(480, Number(p.get("w")) || 390));
const h = Number(p.get("h")) || 844;
const v = (p.get("v") || "home").replace(/[^a-z]/g, "");
const f = document.createElement("iframe");
f.width = w; f.height = h;
f.src = "/app/#" + v;
document.body.appendChild(f);
