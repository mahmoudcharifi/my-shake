/* My Shake : avis clients (fonction Vercel).
   Stockage : base Upstash Redis gratuite connectée au projet Vercel (variables KV_REST_API_URL et KV_REST_API_TOKEN).
   GET    /api/reviews            -> liste des avis publiés
   POST   /api/reviews            -> ajoute un avis { name, stars, text }
   DELETE /api/reviews?id=...     -> supprime un avis (en-tête x-admin-key = variable ADMIN_KEY) */
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const KEY = "myshake:reviews";
const MAX_KEPT = 200, MAX_SHOWN = 60, PER_HOUR = 3;

async function redis(...cmd) {
  const r = await fetch(URL_, { method: "POST", headers: { Authorization: "Bearer " + TOKEN, "Content-Type": "application/json" }, body: JSON.stringify(cmd) });
  const j = await r.json();
  if (!r.ok || j.error) throw new Error(j.error || "redis " + r.status);
  return j.result;
}
const clean = (s, n) => String(s || "").replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, n);

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (!URL_ || !TOKEN) return res.status(503).json({ error: "storage_not_configured" });
  try {
    if (req.method === "GET") {
      const rows = await redis("LRANGE", KEY, 0, MAX_SHOWN - 1);
      return res.status(200).json(rows.map(x => { try { return JSON.parse(x); } catch (e) { return null; } }).filter(Boolean));
    }

    if (req.method === "POST") {
      const b = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
      if (b.website) return res.status(200).json({ ok: true });           // champ piège pour les robots
      const stars = Math.round(Number(b.stars)), text = clean(b.text, 500), name = clean(b.name, 40);
      if (!(stars >= 1 && stars <= 5)) return res.status(400).json({ error: "stars" });
      if (text.length < 2) return res.status(400).json({ error: "text" });
      if (/https?:\/\/|www\./i.test(text + " " + name)) return res.status(400).json({ error: "links" });
      const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "x";
      const rk = "myshake:rl:" + ip;
      const n = await redis("INCR", rk);
      if (n === 1) await redis("EXPIRE", rk, 3600);
      if (n > PER_HOUR) return res.status(429).json({ error: "too_many" });
      const review = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name, stars, text, date: new Date().toISOString().slice(0, 10) };
      await redis("LPUSH", KEY, JSON.stringify(review));
      await redis("LTRIM", KEY, 0, MAX_KEPT - 1);
      return res.status(201).json(review);
    }

    if (req.method === "DELETE") {
      const admin = process.env.ADMIN_KEY;
      if (!admin || req.headers["x-admin-key"] !== admin) return res.status(401).json({ error: "unauthorized" });
      const id = String((req.query && req.query.id) || "");
      const rows = await redis("LRANGE", KEY, 0, MAX_KEPT - 1);
      const hit = rows.find(x => { try { return JSON.parse(x).id === id; } catch (e) { return false; } });
      if (!hit) return res.status(404).json({ error: "not_found" });
      await redis("LREM", KEY, 0, hit);
      return res.status(200).json({ ok: true });
    }

    res.setHeader("Allow", "GET, POST, DELETE");
    return res.status(405).json({ error: "method" });
  } catch (e) {
    return res.status(500).json({ error: "server" });
  }
};
