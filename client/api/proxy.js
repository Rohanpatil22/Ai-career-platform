import https from "node:https";

// Forward raw request bodies, including multipart resume uploads.
export const config = { api: { bodyParser: false }, maxDuration: 60 };

export default function handler(req, res) {
  let backend;
  try {
    backend = new URL(process.env.BACKEND_URL);
    if (backend.protocol !== "https:" || backend.username || backend.password) throw new Error();
  } catch {
    return res.status(503).json({ message: "Backend URL is not configured." });
  }

  const incoming = new URL(req.url, "http://localhost");
  const route = incoming.searchParams.get("__route");
  if (!route || route.split("/").some((part) => !part || part === "." || part === "..")) {
    return res.status(404).end();
  }
  incoming.searchParams.delete("__route");
  const target = new URL(backend.origin);
  target.pathname = `/api/${route}`;
  target.search = incoming.search;

  const headers = {};
  for (const name of ["content-type", "content-length", "accept"]) {
    if (req.headers[name]) headers[name] = req.headers[name];
  }
  const tokenCookie = (req.headers.cookie || "").split(";").map((part) => part.trim()).find((part) => part.startsWith("token="));
  if (tokenCookie) headers.cookie = tokenCookie;

  const upstream = https.request(target, { method: req.method, headers }, (response) => {
    res.statusCode = response.statusCode || 502;
    res.setHeader("Cache-Control", "no-store");
    for (const name of ["content-type", "set-cookie", "retry-after"]) {
      if (response.headers[name]) res.setHeader(name, response.headers[name]);
    }
    response.pipe(res);
  });
  upstream.setTimeout(55000, () => upstream.destroy(new Error("Backend timeout")));
  upstream.on("error", () => {
    if (!res.headersSent) res.status(502).json({ message: "Backend is temporarily unavailable. Please try again." });
    else res.end();
  });
  req.on("aborted", () => upstream.destroy());
  req.pipe(upstream);
}
