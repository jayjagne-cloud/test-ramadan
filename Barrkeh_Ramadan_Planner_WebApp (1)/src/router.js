// Hash router (simple, deployment-friendly)
export function parseRoute(hash) {
  const h = (hash || "#/home").replace(/^#/, "");
  const parts = h.split("/").filter(Boolean);
  const [route, ...rest] = parts;
  return { route: route || "home", params: rest };
}

export function nav(to) {
  if (!to.startsWith("#")) to = "#/" + to.replace(/^\//, "");
  if (location.hash === to) return;
  location.hash = to;
}
