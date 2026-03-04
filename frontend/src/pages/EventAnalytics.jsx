import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

function EventAnalytics() {
  const { eventId } = useParams();
  const [ranking, setRanking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/feedback/ranking-advanced")
      .then(res => {
        const eventData = res.data.find(item => item.main_event_id === Number(eventId));
        setRanking(eventData || null);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [eventId]);

  if (loading) return (
    <div style={{ color: "#94a3b8", padding: 40, textAlign: "center", fontFamily: "'DM Sans', sans-serif" }}>
      <div style={{ fontSize: 28, marginBottom: 12 }}>⏳</div>
      Loading analytics...
    </div>
  );

  if (!ranking) return (
    <div style={{ color: "#475569", padding: 40, textAlign: "center", fontFamily: "'DM Sans', sans-serif" }}>
      <div style={{ fontSize: 32, marginBottom: 12 }}>📊</div>
      <div style={{ fontSize: 14 }}>No analytics data available for this event yet.</div>
    </div>
  );

  const renderStars = (rating) => {
    const r = Math.round(Number(rating));
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} style={{ color: i < r ? "#f59e0b" : "#334155", fontSize: 18 }}>★</span>
    ));
  };

  const metrics = [
    { icon: "⭐", label: "Average Rating", value: Number(ranking.avg_rating).toFixed(1), sub: "out of 5.0", accent: "#f59e0b" },
    { icon: "💬", label: "Feedback Count", value: ranking.feedback_count, sub: "responses", accent: "#818cf8" },
    { icon: "👥", label: "Attendance", value: ranking.attendance, sub: "check-ins", accent: "#22c55e" },
    { icon: "🤖", label: "ML Score", value: Number(ranking.score).toFixed(2), sub: "performance index", accent: "#a78bfa" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;600&display=swap');

        .ea-root { font-family: 'DM Sans', sans-serif; }

        .ea-title {
          font-family: 'Playfair Display', serif;
          font-size: 22px;
          font-weight: 900;
          color: #f8fafc;
          margin-bottom: 4px;
        }

        .ea-sub {
          font-size: 13px;
          color: #94a3b8;
          margin-bottom: 24px;
          font-weight: 300;
        }

        .ea-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 14px;
          margin-bottom: 28px;
        }

        .ea-card {
          background: rgba(8,13,46,0.8);
          border: 1px solid rgba(139,92,246,0.12);
          border-radius: 12px;
          padding: 22px 20px;
          backdrop-filter: blur(20px);
          transition: all 0.25s;
          position: relative;
          overflow: hidden;
        }

        .ea-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: var(--ac, #7c3aed);
          opacity: 0.6;
        }

        .ea-card:hover {
          border-color: rgba(139,92,246,0.24);
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(0,0,0,0.3);
        }

        .ea-icon { font-size: 22px; margin-bottom: 14px; display: block; }

        .ea-value {
          font-family: 'Playfair Display', serif;
          font-size: 30px;
          font-weight: 700;
          display: block;
          margin-bottom: 4px;
        }

        .ea-label {
          font-size: 12px;
          font-weight: 500;
          color: #f8fafc;
          display: block;
          margin-bottom: 2px;
        }

        .ea-sublabel {
          font-size: 11px;
          color: #475569;
          letter-spacing: 0.05em;
        }

        .ea-stars-section {
          background: rgba(8,13,46,0.8);
          border: 1px solid rgba(139,92,246,0.12);
          border-radius: 12px;
          padding: 22px 24px;
          backdrop-filter: blur(20px);
        }

        .ea-stars-title {
          font-size: 12px;
          font-weight: 600;
          color: #c4b5fd;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 14px;
        }

        .ea-stars-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .ea-stars-score {
          font-family: 'Playfair Display', serif;
          font-size: 36px;
          font-weight: 700;
          color: #f59e0b;
        }

        .ea-bar-wrap {
          flex: 1;
        }

        .ea-bar-bg {
          height: 8px;
          background: rgba(139,92,246,0.1);
          border-radius: 100px;
          overflow: hidden;
        }

        .ea-bar-fill {
          height: 100%;
          border-radius: 100px;
          background: linear-gradient(90deg, #f59e0b, #fcd34d);
          transition: width 1s ease;
        }

        .ea-bar-label {
          font-size: 11px;
          color: #475569;
          margin-top: 5px;
        }
      `}</style>

      <div className="ea-root">
        <h2 className="ea-title">Analytics</h2>
        <p className="ea-sub">Feedback and performance metrics for this event</p>

        <div className="ea-grid">
          {metrics.map(({ icon, label, value, sub, accent }) => (
            <div key={label} className="ea-card" style={{ "--ac": accent }}>
              <span className="ea-icon">{icon}</span>
              <span className="ea-value" style={{ color: accent }}>{value}</span>
              <span className="ea-label">{label}</span>
              <span className="ea-sublabel">{sub}</span>
            </div>
          ))}
        </div>

        <div className="ea-stars-section">
          <div className="ea-stars-title">Rating Breakdown</div>
          <div className="ea-stars-row">
            <div className="ea-stars-score">{Number(ranking.avg_rating).toFixed(1)}</div>
            <div className="ea-bar-wrap">
              <div>{renderStars(ranking.avg_rating)}</div>
              <div className="ea-bar-bg" style={{ marginTop: 8 }}>
                <div className="ea-bar-fill" style={{ width: `${(Number(ranking.avg_rating) / 5) * 100}%` }} />
              </div>
              <div className="ea-bar-label">Based on {ranking.feedback_count} responses</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default EventAnalytics;
