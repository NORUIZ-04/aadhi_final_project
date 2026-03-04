import { useEffect, useState } from "react";
import { useParams, Outlet, NavLink, useNavigate } from "react-router-dom";
import API from "../services/api";

function EventDashboard() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const role = localStorage.getItem("role");
  const userEventId = localStorage.getItem("event_id");
  const [event, setEvent] = useState(null);

  useEffect(() => {
    if (role !== "event_staff" && role !== "admin") { navigate("/login"); return; }
    if (role === "event_staff" && userEventId !== eventId) { navigate("/login"); }
  }, [role, eventId, userEventId, navigate]);

  useEffect(() => {
    API.get(`/events/${eventId}`).then(res => setEvent(res.data)).catch(console.error);
  }, [eventId]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@300;400;500;600&display=swap');

        :root {
          --navy: #050818;
          --surface: #080d2e;
          --violet: #7c3aed;
          --electric: #818cf8;
          --soft: #c4b5fd;
          --white: #f8fafc;
          --muted: #94a3b8;
          --subtle: #475569;
          --border: rgba(139,92,246,0.12);
          --border2: rgba(139,92,246,0.22);
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .event-wrapper {
          min-height: 100vh;
          background: var(--navy);
          font-family: 'DM Sans', sans-serif;
          display: flex;
          flex-direction: column;
        }

        .top-navbar {
          height: 60px;
          background: rgba(5,8,24,0.97);
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
          padding: 0 28px;
          gap: 24px;
          position: sticky;
          top: 0;
          z-index: 100;
          backdrop-filter: blur(20px);
          position: relative;
        }

        .top-navbar::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, #7c3aed, #818cf8, #7c3aed, transparent);
        }

        .navbar-left {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-right: 12px;
        }

        .navbar-left h2 {
          font-family: 'Playfair Display', serif;
          font-size: 16px;
          font-weight: 700;
          color: var(--white);
          white-space: nowrap;
        }

        .event-id {
          font-size: 11px;
          color: var(--subtle);
          background: rgba(139,92,246,0.1);
          border: 1px solid var(--border);
          padding: 2px 8px;
          border-radius: 100px;
          font-family: monospace;
        }

        .navbar-links {
          display: flex;
          align-items: center;
          gap: 2px;
          flex: 1;
        }

        .navbar-links a {
          color: var(--muted);
          text-decoration: none;
          font-size: 13px;
          font-weight: 400;
          padding: 6px 14px;
          border-radius: 6px;
          transition: all 0.2s;
          border: 1px solid transparent;
        }

        .navbar-links a:hover {
          color: var(--soft);
          background: rgba(139,92,246,0.08);
        }

        .navbar-links a.active {
          color: var(--electric);
          background: rgba(129,140,248,0.1);
          border-color: rgba(129,140,248,0.2);
          font-weight: 500;
        }

        .logout-btn {
          margin-left: auto;
          background: rgba(239,68,68,0.08);
          border: 1px solid rgba(239,68,68,0.2);
          color: #fca5a5;
          padding: 7px 16px;
          border-radius: 6px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.2s;
          white-space: nowrap;
        }

        .logout-btn:hover {
          background: rgba(239,68,68,0.15);
          border-color: rgba(239,68,68,0.4);
        }

        .page-content {
          flex: 1;
          padding: 32px;
          max-width: 1200px;
          width: 100%;
          margin: 0 auto;
        }

        @media (max-width: 768px) {
          .top-navbar { flex-wrap: wrap; height: auto; padding: 12px 16px; gap: 10px; }
          .navbar-links { order: 3; width: 100%; }
          .page-content { padding: 20px 16px; }
        }
      `}</style>

      <div className="event-wrapper">
        <header className="top-navbar">
          <div className="navbar-left">
            <h2>{event?.title || "Event Portal"}</h2>
            <span className="event-id">#{eventId}</span>
          </div>

          <nav className="navbar-links">
            <NavLink to="" end>Dashboard</NavLink>
            <NavLink to="scanner">Scanner</NavLink>
            <NavLink to="history">History</NavLink>
            <NavLink to="analytics">Analytics</NavLink>
          </nav>

          <button className="logout-btn" onClick={() => { localStorage.clear(); navigate("/login"); }}>
            Sign Out
          </button>
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </>
  );
}

export default EventDashboard;
