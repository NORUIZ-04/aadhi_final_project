import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { saveAuth } from "../services/auth";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [focused, setFocused] = useState("");

  const navigate = useNavigate();

  const login = async () => {
    if (loading) return;
    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }
    setError("");
    setLoading(true);

    try {
      localStorage.clear();
      const formData = new URLSearchParams();
      formData.append("username", email);
      formData.append("password", password);

      const res = await API.post("/auth/login", formData, {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      });

      saveAuth(res.data);
      localStorage.setItem("role", res.data.role);
      if (res.data.event_id) localStorage.setItem("event_id", res.data.event_id);

      const role = res.data.role;
      const eventId = res.data.event_id;

      if (role === "admin") navigate("/dashboard");
      else if (role === "event_staff") {
        if (!eventId) { setError("Event staff not linked to any event."); localStorage.clear(); return; }
        navigate(`/event/${eventId}/scanner`);
      } else if (role === "scanner") navigate("/scanner");
      else navigate("/events");

    } catch (err) {
      setError(err.response?.data?.detail || "Invalid credentials. Please try again.");
    }
    setLoading(false);
  };

  const handleKey = (e) => { if (e.key === "Enter") login(); };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;600&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }

        :root {
          --navy: #050818;
          --navy2: #080d2e;
          --purple: #6d28d9;
          --violet: #7c3aed;
          --electric: #818cf8;
          --glow: #a78bfa;
          --soft: #c4b5fd;
          --white: #f8fafc;
          --muted: #94a3b8;
          --border: rgba(139,92,246,0.2);
          --border-focus: rgba(139,92,246,0.6);
        }

        .login-root {
          min-height: 100vh;
          background: var(--navy);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow: hidden;
        }

        /* Ambient glow orbs */
        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(100px);
          pointer-events: none;
          z-index: 0;
        }
        .orb-1 {
          width: 500px; height: 500px;
          background: rgba(109,40,217,0.12);
          top: -150px; right: -100px;
        }
        .orb-2 {
          width: 400px; height: 400px;
          background: rgba(67,56,202,0.1);
          bottom: -100px; left: -100px;
        }

        .login-root::after {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--violet), var(--electric), var(--violet), transparent);
          z-index: 10;
        }

        .login-wrapper {
          position: relative;
          z-index: 5;
          width: 100%;
          max-width: 420px;
          padding: 24px;
          animation: fadeUp 0.7s ease both;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .login-card {
          background: rgba(8,13,46,0.8);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 48px 44px;
          backdrop-filter: blur(30px);
          box-shadow: 0 0 80px rgba(109,40,217,0.08), 0 40px 80px rgba(0,0,0,0.4);
          position: relative;
          overflow: hidden;
        }

        /* Card top accent */
        .login-card::before {
          content: '';
          position: absolute;
          top: 0; left: 20%; right: 20%;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--violet), transparent);
        }

        .login-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 36px;
        }

        .brand-mark {
          width: 36px; height: 36px;
          background: linear-gradient(135deg, var(--violet), var(--purple));
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          box-shadow: 0 4px 20px rgba(109,40,217,0.4);
        }

        .brand-name {
          font-family: 'Playfair Display', serif;
          font-size: 18px;
          font-weight: 700;
          color: var(--white);
        }

        .login-heading {
          font-family: 'Playfair Display', serif;
          font-size: 30px;
          font-weight: 900;
          color: var(--white);
          margin-bottom: 8px;
          letter-spacing: -0.01em;
        }

        .login-subheading {
          font-size: 14px;
          font-weight: 300;
          color: var(--muted);
          margin-bottom: 36px;
          line-height: 1.5;
        }

        .field-group {
          margin-bottom: 18px;
        }

        .field-label {
          display: block;
          font-size: 12px;
          font-weight: 500;
          color: var(--soft);
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 8px;
        }

        .field-input {
          width: 100%;
          background: rgba(5,8,24,0.7);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 14px 16px;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 400;
          color: var(--white);
          outline: none;
          transition: all 0.25s ease;
          caret-color: var(--electric);
        }

        .field-input::placeholder { color: rgba(148,163,184,0.4); }

        .field-input:focus {
          border-color: var(--border-focus);
          background: rgba(8,13,46,0.9);
          box-shadow: 0 0 0 3px rgba(124,58,237,0.12), 0 0 20px rgba(124,58,237,0.08);
        }

        .field-input.focused {
          border-color: var(--border-focus);
        }

        .error-msg {
          background: rgba(239,68,68,0.1);
          border: 1px solid rgba(239,68,68,0.25);
          border-radius: 8px;
          padding: 12px 14px;
          font-size: 13px;
          color: #fca5a5;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .btn-login {
          width: 100%;
          background: linear-gradient(135deg, var(--violet), var(--purple));
          color: white;
          border: none;
          padding: 16px;
          border-radius: 8px;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
          letter-spacing: 0.02em;
          transition: all 0.3s ease;
          box-shadow: 0 4px 24px rgba(109,40,217,0.35);
          margin-top: 8px;
          position: relative;
          overflow: hidden;
        }

        .btn-login::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.12), transparent);
          opacity: 0;
          transition: opacity 0.3s;
        }

        .btn-login:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 8px 36px rgba(109,40,217,0.5);
        }

        .btn-login:hover:not(:disabled)::after { opacity: 1; }

        .btn-login:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .spinner {
          display: inline-block;
          width: 14px; height: 14px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
          margin-right: 8px;
          vertical-align: middle;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .login-footer {
          margin-top: 28px;
          text-align: center;
          font-size: 14px;
          color: var(--muted);
        }

        .login-footer span {
          color: var(--soft);
          cursor: pointer;
          font-weight: 500;
          transition: color 0.2s;
        }

        .login-footer span:hover { color: var(--electric); }

        .divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 24px 0;
        }

        .divider-line {
          flex: 1;
          height: 1px;
          background: var(--border);
        }

        .divider-text {
          font-size: 11px;
          color: rgba(148,163,184,0.4);
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .back-home {
          display: block;
          text-align: center;
          font-size: 13px;
          color: rgba(148,163,184,0.4);
          cursor: pointer;
          transition: color 0.2s;
          margin-top: 20px;
          text-decoration: none;
        }

        .back-home:hover { color: var(--muted); }

        @media (max-width: 480px) {
          .login-card { padding: 36px 28px; }
        }
      `}</style>

      <div className="login-root">
        <div className="orb orb-1" />
        <div className="orb orb-2" />

        <div className="login-wrapper">
          <div className="login-card">
            <div className="login-brand">
              <div className="brand-mark">⚡</div>
              <span className="brand-name">Symposium OS</span>
            </div>

            <h1 className="login-heading">Welcome back</h1>
            <p className="login-subheading">Sign in to your account to continue</p>

            {error && (
              <div className="error-msg">
                <span>⚠</span> {error}
              </div>
            )}

            <div className="field-group">
              <label className="field-label">Email Address</label>
              <input
                className={`field-input ${focused === "email" ? "focused" : ""}`}
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocused("email")}
                onBlur={() => setFocused("")}
                onKeyDown={handleKey}
                type="email"
                autoComplete="email"
              />
            </div>

            <div className="field-group">
              <label className="field-label">Password</label>
              <input
                className={`field-input ${focused === "password" ? "focused" : ""}`}
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setFocused("password")}
                onBlur={() => setFocused("")}
                onKeyDown={(e) => e.key === "Enter" && login()}
                autoComplete="current-password"
              />
            </div>

            <button className="btn-login" onClick={login} disabled={loading}>
              {loading && <span className="spinner" />}
              {loading ? "Signing in..." : "Sign In"}
            </button>

            <div className="login-footer">
              Don't have an account?{" "}
              <span onClick={() => navigate("/register")}>Create one</span>
            </div>

            <a className="back-home" onClick={() => navigate("/")}>← Back to home</a>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
