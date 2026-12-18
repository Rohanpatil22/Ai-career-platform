export function signInUrl(path = "") {
  const params = new URLSearchParams();
  if (/^\/dashboard(?:[/?#]|$)/.test(path)) params.set("next", path);
  const query = params.toString();
  return query ? `/login?${query}` : "/login";
}

export function safeReturnPath(value) {
  if (!value || value.includes("\\")) return "/dashboard/content";
  try {
    const url = new URL(value, window.location.origin);
    if (url.origin === window.location.origin && (url.pathname === "/dashboard" || url.pathname.startsWith("/dashboard/"))) {
      return `${url.pathname}${url.search}${url.hash}`;
    }
  } catch {
    // Use the dashboard when the return path is invalid.
  }
  return "/dashboard/content";
}
