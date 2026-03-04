import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import EventChatbot from "../components/EventChatbot";

function ParticipantEvents() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [subEvents, setSubEvents] = useState([]);
  const [foodPlans, setFoodPlans] = useState([]);
  const [selectedSubs, setSelectedSubs] = useState([]);
  const [selectedFoods, setSelectedFoods] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => { API.get("/events/").then(r => setEvents(r.data)).catch(console.error); }, []);

  useEffect(() => {
    let total = 0;
    selectedSubs.forEach(s => total += s.price);
    selectedFoods.forEach(f => total += f.price);
    setTotalAmount(total);
  }, [selectedSubs, selectedFoods]);

  const openEvent = async (event) => {
    if (event.is_ended) return;
    setSelectedEvent(event);
    const [subs, foods] = await Promise.all([
      API.get(`/sub-events/${event.id}`),
      API.get(`/food-plans/${event.id}`)
    ]);
    setSubEvents(subs.data);
    setFoodPlans(foods.data);
    setSelectedSubs([]);
    setSelectedFoods([]);
  };

  const toggleSub = (sub) => setSelectedSubs(prev =>
    prev.find(s => s.id === sub.id) ? prev.filter(s => s.id !== sub.id) : [...prev, sub]
  );

  const toggleFood = (food) => setSelectedFoods(prev =>
    prev.find(f => f.id === food.id) ? prev.filter(f => f.id !== food.id) : [...prev, food]
  );

  const register = async () => {
    if (!selectedEvent) return;
    if (!name || !email || !phone) { setError("Please fill all required fields."); return; }
    setError("");
    setLoading(true);
    try {
      const res = await API.post("/registrations/", {
        main_event_id: selectedEvent.id,
        sub_event_ids: selectedSubs.map(s => s.id),
        food_plan_ids: selectedFoods.map(f => f.id),
        participant_name: name,
        participant_email: email,
        participant_phone: phone,
        participant_location: location
      });
      navigate(`/payment/${res.data.id}`);
    } catch (err) {
      setError(err.response?.data?.detail || "Registration failed.");
    }
    setLoading(false);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --navy: #050818;
          --surface: rgba(8,13,46,0.8);
          --violet: #7c3aed;
          --purple: #6d28d9;
          --electric: #818cf8;
          --glow: #a78bfa;
          --soft: #c4b5fd;
          --white: #f8fafc;
          --muted: #94a3b8;
          --subtle: #475569;
          --border: rgba(139,92,246,0.12);
          --border2: rgba(139,92,246,0.24);
          --green: #22c55e;
        }

        .pe-root {
          min-height: 100vh;
          background: var(--navy);
          font-family: 'DM Sans', sans-serif;
          position: relative;
        }

        .pe-root::before {
          content: '';
          position: fixed;
          top: -200px; left: 50%;
          transform: translateX(-50%);
          width: 800px; height: 500px;
          background: radial-gradient(ellipse, rgba(109,40,217,0.1) 0%, transparent 70%);
          pointer-events: none;
          z-index: 0;
        }

        /* TOP BAR */
        .pe-topbar {
          height: 60px;
          background: rgba(5,8,24,0.97);
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 32px;
          position: sticky;
          top: 0;
          z-index: 100;
          backdrop-filter: blur(20px);
        }

        .pe-topbar::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, #7c3aed, #818cf8, #7c3aed, transparent);
        }

        .pe-logo {
          font-family: 'Playfair Display', serif;
          font-size: 17px;
          font-weight: 700;
          color: var(--white);
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .pe-logo-mark {
          width: 28px; height: 28px;
          background: linear-gradient(135deg, #7c3aed, #6d28d9);
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          box-shadow: 0 0 14px rgba(109,40,217,0.4);
        }

        .pe-logout {
          background: rgba(239,68,68,0.08);
          border: 1px solid rgba(239,68,68,0.2);
          color: #fca5a5;
          padding: 7px 16px;
          border-radius: 6px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .pe-logout:hover { background: rgba(239,68,68,0.15); }

        /* BODY */
        .pe-body {
          max-width: 1100px;
          margin: 0 auto;
          padding: 32px;
          position: relative;
          z-index: 1;
        }

        .pe-page-title {
          font-family: 'Playfair Display', serif;
          font-size: 26px;
          font-weight: 900;
          color: var(--white);
          margin-bottom: 6px;
        }

        .pe-page-sub {
          font-size: 13px;
          color: var(--muted);
          font-weight: 300;
          margin-bottom: 28px;
        }

        /* EVENTS GRID */
        .ev-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 18px;
        }

        .ev-tile {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 14px;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.25s;
          backdrop-filter: blur(20px);
          position: relative;
        }

        .ev-tile::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--violet), transparent);
          opacity: 0;
          transition: opacity 0.3s;
        }

        .ev-tile:hover:not(.ev-tile-ended) {
          border-color: var(--border2);
          transform: translateY(-3px);
          box-shadow: 0 12px 36px rgba(0,0,0,0.35);
        }

        .ev-tile:hover:not(.ev-tile-ended)::before { opacity: 1; }

        .ev-tile-ended {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .ev-tile-banner {
          width: 100%;
          height: 150px;
          object-fit: cover;
          display: block;
          border-bottom: 1px solid var(--border);
        }

        .ev-tile-body {
          padding: 18px 20px;
        }

        .ev-tile-title {
          font-size: 15px;
          font-weight: 600;
          color: var(--white);
          margin-bottom: 6px;
        }

        .ev-tile-desc {
          font-size: 13px;
          color: var(--muted);
          font-weight: 300;
          line-height: 1.5;
          margin-bottom: 10px;
        }

        .ev-tile-date {
          font-size: 12px;
          color: var(--subtle);
          margin-bottom: 8px;
        }

        .ended-badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: rgba(239,68,68,0.1);
          color: #fca5a5;
          border: 1px solid rgba(239,68,68,0.2);
          border-radius: 100px;
          padding: 3px 10px;
          font-size: 11px;
          font-weight: 500;
        }

        .ev-tile-cta {
          margin-top: 12px;
          font-size: 12px;
          color: var(--electric);
          font-weight: 500;
        }

        /* DETAIL VIEW */
        .detail-wrapper {
          max-width: 680px;
          animation: fadeUp 0.4s ease both;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .detail-back {
          background: rgba(139,92,246,0.1);
          border: 1px solid var(--border2);
          color: var(--soft);
          padding: 8px 16px;
          border-radius: 6px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.2s;
          margin-bottom: 24px;
          display: inline-block;
        }

        .detail-back:hover { background: rgba(139,92,246,0.18); }

        .detail-title {
          font-family: 'Playfair Display', serif;
          font-size: 24px;
          font-weight: 900;
          color: var(--white);
          margin-bottom: 24px;
        }

        .detail-section {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 20px 22px;
          margin-bottom: 16px;
          backdrop-filter: blur(20px);
        }

        .detail-section-title {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--soft);
          margin-bottom: 14px;
        }

        .option-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 12px;
          border-radius: 8px;
          transition: background 0.2s;
          margin-bottom: 4px;
        }

        .option-row:hover { background: rgba(139,92,246,0.06); }

        .option-row label {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--muted);
          font-size: 14px;
          cursor: pointer;
          flex: 1;
        }

        .option-row input[type="checkbox"] {
          width: 16px; height: 16px;
          accent-color: var(--electric);
          cursor: pointer;
        }

        .option-price {
          font-size: 13px;
          font-weight: 500;
          color: var(--electric);
          font-family: monospace;
        }

        .option-empty {
          font-size: 13px;
          color: var(--subtle);
          text-align: center;
          padding: 16px 0;
        }

        .field-group { margin-bottom: 14px; }

        .field-label {
          display: block;
          font-size: 11px;
          font-weight: 500;
          color: var(--soft);
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 6px;
        }

        .field-input {
          width: 100%;
          background: rgba(5,8,24,0.7);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 12px 14px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          color: var(--white);
          outline: none;
          transition: all 0.2s;
          caret-color: var(--electric);
        }

        .field-input::placeholder { color: rgba(148,163,184,0.35); }

        .field-input:focus {
          border-color: rgba(139,92,246,0.5);
          box-shadow: 0 0 0 3px rgba(124,58,237,0.1);
        }

        .total-box {
          background: rgba(129,140,248,0.08);
          border: 1px solid rgba(129,140,248,0.2);
          border-radius: 10px;
          padding: 16px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .total-label {
          font-size: 13px;
          color: var(--muted);
          font-weight: 400;
        }

        .total-amount {
          font-family: 'Playfair Display', serif;
          font-size: 22px;
          font-weight: 700;
          color: var(--electric);
        }

        .error-msg {
          background: rgba(239,68,68,0.1);
          border: 1px solid rgba(239,68,68,0.2);
          border-radius: 8px;
          padding: 12px 14px;
          font-size: 13px;
          color: #fca5a5;
          margin-bottom: 14px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .proceed-btn {
          width: 100%;
          background: linear-gradient(135deg, #7c3aed, #6d28d9);
          color: white;
          border: none;
          padding: 15px;
          border-radius: 8px;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 4px 24px rgba(109,40,217,0.35);
        }

        .proceed-btn:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 8px 32px rgba(109,40,217,0.5);
        }

        .proceed-btn:disabled { opacity: 0.6; cursor: not-allowed; }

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

        @keyframes spin { to { transform: rotate(360deg); } }

        @media (max-width: 600px) {
          .pe-body { padding: 20px 16px; }
          .ev-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="pe-root">
        <div className="pe-topbar">
          <div className="pe-logo">
            <span className="pe-logo-mark">⚡</span>
            Symposium OS
          </div>
          <button className="pe-logout" onClick={() => { localStorage.clear(); window.location.href = "/"; }}>
            Sign Out
          </button>
        </div>

        <div className="pe-body">
          {!selectedEvent ? (
            <>
              <h1 className="pe-page-title">Available Events</h1>
              <p className="pe-page-sub">Select an event to register and choose your sessions</p>

              <div className="ev-grid">
                {events.map(event => (
                  <div
                    key={event.id}
                    className={`ev-tile ${event.is_ended ? "ev-tile-ended" : ""}`}
                    onClick={() => openEvent(event)}
                  >
                    {event.banner_url && (
                      <img
                        src={`http://127.0.0.1:8000/${event.banner_url}`}
                        alt="Banner"
                        className="ev-tile-banner"
                      />
                    )}
                    <div className="ev-tile-body">
                      <div className="ev-tile-title">{event.title}</div>
                      <p className="ev-tile-desc">{event.description}</p>
                      <div className="ev-tile-date">
                        📅 {new Date(event.event_date).toLocaleDateString()}
                      </div>
                      {event.is_ended
                        ? <span className="ended-badge">⏹ Event Ended</span>
                        : <div className="ev-tile-cta">Register →</div>
                      }
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="detail-wrapper">
              <button className="detail-back" onClick={() => setSelectedEvent(null)}>← Back to Events</button>
              <h1 className="detail-title">{selectedEvent.title}</h1>

              {/* Sub Events */}
              <div className="detail-section">
                <div className="detail-section-title">Sessions & Sub-Events</div>
                {subEvents.length === 0
                  ? <p className="option-empty">No sub-events available</p>
                  : subEvents.map(sub => (
                    <div key={sub.id} className="option-row">
                      <label>
                        <input type="checkbox" onChange={() => toggleSub(sub)} checked={!!selectedSubs.find(s => s.id === sub.id)} />
                        {sub.title}
                      </label>
                      <span className="option-price">₹{sub.price}</span>
                    </div>
                  ))
                }
              </div>

              {/* Food Plans */}
              <div className="detail-section">
                <div className="detail-section-title">Food Plans</div>
                {foodPlans.length === 0
                  ? <p className="option-empty">No food plans available</p>
                  : foodPlans.map(food => (
                    <div key={food.id} className="option-row">
                      <label>
                        <input type="checkbox" onChange={() => toggleFood(food)} checked={!!selectedFoods.find(f => f.id === food.id)} />
                        {food.name}
                      </label>
                      <span className="option-price">₹{food.price}</span>
                    </div>
                  ))
                }
              </div>

              {/* Personal Details */}
              <div className="detail-section">
                <div className="detail-section-title">Your Details</div>
                <div className="field-group">
                  <label className="field-label">Full Name *</label>
                  <input className="field-input" placeholder="Enter your name" value={name} onChange={e => setName(e.target.value)} />
                </div>
                <div className="field-group">
                  <label className="field-label">Email *</label>
                  <input className="field-input" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
                </div>
                <div className="field-group">
                  <label className="field-label">Phone *</label>
                  <input className="field-input" placeholder="+91 00000 00000" value={phone} onChange={e => setPhone(e.target.value)} />
                </div>
                <div className="field-group">
                  <label className="field-label">Location</label>
                  <input className="field-input" placeholder="City, State" value={location} onChange={e => setLocation(e.target.value)} />
                </div>
              </div>

              {error && <div className="error-msg">⚠ {error}</div>}

              <div className="total-box">
                <span className="total-label">Total Amount</span>
                <span className="total-amount">₹{totalAmount}</span>
              </div>

              <button className="proceed-btn" onClick={register} disabled={loading}>
                {loading && <span className="spinner" />}
                {loading ? "Processing..." : "Proceed to Payment →"}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Floating AI Chatbot */}
      <EventChatbot />
    </>
  );
}

export default ParticipantEvents;
