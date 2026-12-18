import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import api from "./services/api.js";
import { signInUrl } from "./services/authRedirect.js";

function RequireAuth({ children }) {
  const location = useLocation();
  const [status, setStatus] = useState("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const checkSession = () => {
      api.get("/auth/session", { signal: controller.signal, skipAuthRedirect: true })
        .then(() => { if (!controller.signal.aborted) setStatus("authorized"); })
        .catch((error) => {
          if (!controller.signal.aborted) setStatus(error.response?.status === 401 ? "unauthorized" : "error");
        });
    };
    checkSession();
    window.addEventListener("focus", checkSession);
    const interval = window.setInterval(checkSession, 60_000);
    return () => {
      controller.abort();
      window.removeEventListener("focus", checkSession);
      window.clearInterval(interval);
    };
  }, [attempt, location.pathname]);

  if (status === "unauthorized") {
    return <Navigate replace to={signInUrl(`${location.pathname}${location.search}${location.hash}`)} />;
  }
  if (status === "error") {
    return <main className="p-8 text-center text-slate-700"><p>Could not verify your session.</p><button type="button" className="mt-3 font-semibold text-blue-700 underline" onClick={() => { setStatus("loading"); setAttempt((n) => n + 1); }}>Try again</button></main>;
  }
  if (status === "loading") return <main role="status" className="p-8 text-center text-slate-600">Checking your session…</main>;
  return children;
}

export default RequireAuth;
