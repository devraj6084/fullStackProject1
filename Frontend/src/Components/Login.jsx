import { useState } from "react";
import { useNavigate } from "react-router-dom";


const ENDPOINT = "http://localhost:8000/auth/login";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Username aur password dono bharo.");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      // Token localStorage me store — Admin panel isse header me bhejega
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);

      navigate("/wp-admin");
    } catch (err) {
      setError(err.message || "Kuch galat ho gaya.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lg-wrap">
      <style>{`
        .lg-wrap {
          --teal: #0f766e;
          --teal-bright: #14b8a6;
          --ink: #0f172a;
          --muted: #64748b;
          --line: #e2e8f0;
          --bg: #f8fafc;
          font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
          color: var(--ink);
          max-width: 380px;
          margin: 60px auto;
          padding: 0 16px;
        }
        .lg-card {
          background: #fff;
          border: 1px solid var(--line);
          border-radius: 16px;
          padding: 28px 26px 30px;
          box-shadow: 0 1px 2px rgba(15,23,42,.04), 0 12px 32px -18px rgba(15,118,110,.35);
        }
        .lg-eyebrow {
          display: inline-flex; align-items: center; gap: 7px;
          font-size: 12px; font-weight: 600; letter-spacing: .08em;
          text-transform: uppercase; color: var(--teal);
          margin-bottom: 6px;
        }
        .lg-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--teal-bright); }
        .lg-title { font-size: 22px; font-weight: 700; margin: 0 0 22px; letter-spacing: -.01em; }
        .lg-field { margin-bottom: 16px; }
        .lg-label { display: block; font-size: 13px; font-weight: 600; margin-bottom: 6px; color: #334155; }
        .lg-input {
          width: 100%; box-sizing: border-box;
          padding: 11px 13px; font-size: 14px;
          border: 1px solid var(--line); border-radius: 10px;
          background: var(--bg); color: var(--ink);
          outline: none; transition: border-color .15s, box-shadow .15s, background .15s;
        }
        .lg-input:focus {
          border-color: var(--teal-bright);
          box-shadow: 0 0 0 3px rgba(20,184,166,.15);
          background: #fff;
        }
        .lg-btn {
          width: 100%; margin-top: 8px; padding: 12px;
          font-size: 15px; font-weight: 600; color: #fff;
          background: var(--teal); border: none; border-radius: 10px;
          cursor: pointer; transition: background .15s, transform .05s;
        }
        .lg-btn:hover:not(:disabled) { background: #0d5f58; }
        .lg-btn:active:not(:disabled) { transform: translateY(1px); }
        .lg-btn:disabled { opacity: .6; cursor: not-allowed; }
        .lg-msg { margin-top: 14px; padding: 10px 13px; border-radius: 10px; font-size: 13.5px; font-weight: 500; background: #fef2f2; color: #b91c1c; border: 1px solid #fecaca; }
      `}</style>

      <form className="lg-card" onSubmit={handleSubmit}>
        <span className="lg-eyebrow"><span className="lg-dot" /> Admin</span>
        <h2 className="lg-title">Login</h2>

        <div className="lg-field">
          <label className="lg-label">Username</label>
          <input
            className="lg-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="e.g. admin"
          />
        </div>

        <div className="lg-field">
          <label className="lg-label">Password</label>
          <input
            className="lg-input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </div>

        <button className="lg-btn" type="submit" disabled={loading}>
          {loading ? "Logging in…" : "Login"}
        </button>

        {error && <div className="lg-msg">{error}</div>}
      </form>
    </div>
  );
}
