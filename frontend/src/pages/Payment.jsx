import { useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import API from "../services/api";
import QRCode from "react-qr-code";

function Payment() {
  const { registrationId } = useParams();
  const [searchParams] = useSearchParams();
  const amount = searchParams.get("amount");

  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [eventQr, setEventQr] = useState(null);
  const [foodQr, setFoodQr] = useState(null);
  const [error, setError] = useState("");

  const num1 = 7, num2 = 3;
  const correctAnswer = num1 + num2;

  const handleDownload = async () => {
    try {
      const response = await API.get(`/ticket/download/${registrationId}`, { responseType: "blob" });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `ticket_${registrationId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      setError("Failed to download ticket. Please try again.");
    }
  };

  const handlePayment = async () => {
    if (Number(captchaAnswer) !== correctAnswer) {
      setError("Incorrect answer. Please try again.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await API.post(`/payments/mock-success/${registrationId}`, { amount: Number(amount) });
      const qrRes = await API.post(`/qr/generate/${registrationId}`);
      setEventQr(qrRes.data.event_qr || null);
      setFoodQr(qrRes.data.food_qr || null);
      setPaymentSuccess(true);
    } catch (err) {
      setError(err.response?.data?.detail || "Payment failed. Please try again.");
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
          --surface: rgba(8,13,46,0.85);
          --violet: #7c3aed;
          --purple: #6d28d9;
          --electric: #818cf8;
          --glow: #a78bfa;
          --soft: #c4b5fd;
          --white: #f8fafc;
          --muted: #94a3b8;
          --subtle: #475569;
          --border: rgba(139,92,246,0.15);
          --border2: rgba(139,92,246,0.28);
          --green: #22c55e;
        }

        .pay-root {
          min-height: 100vh;
          background: var(--navy);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'DM Sans', sans-serif;
          padding: 40px 24px;
          position: relative;
          overflow: hidden;
        }

        .pay-root::before {
          content: '';
          position: absolute;
          top: -150px; left: 50%;
          transform: translateX(-50%);
          width: 700px; height: 500px;
          background: radial-gradient(ellipse, rgba(109,40,217,0.12) 0%, transparent 70%);
          pointer-events: none;
        }

        .pay-root::after {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, #7c3aed, #818cf8, #7c3aed, transparent);
        }

        .pay-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 48px 44px;
          width: 100%;
          max-width: 480px;
          backdrop-filter: blur(30px);
          box-shadow: 0 0 80px rgba(109,40,217,0.08), 0 40px 80px rgba(0,0,0,0.4);
          position: relative;
          animation: fadeUp 0.6s ease both;
          z-index: 1;
        }

        .pay-card::before {
          content: '';
          position: absolute;
          top: 0; left: 20%; right: 20%;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--violet), transparent);
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .pay-brand {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 32px;
        }

        .pay-brand-mark {
          width: 32px; height: 32px;
          background: linear-gradient(135deg, var(--violet), var(--purple));
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          box-shadow: 0 4px 16px rgba(109,40,217,0.4);
        }

        .pay-brand-name {
          font-family: 'Playfair Display', serif;
          font-size: 16px;
          font-weight: 700;
          color: var(--white);
        }

        .pay-title {
          font-family: 'Playfair Display', serif;
          font-size: 26px;
          font-weight: 900;
          color: var(--white);
          margin-bottom: 8px;
          letter-spacing: -0.01em;
        }

        .pay-subtitle {
          font-size: 14px;
          color: var(--muted);
          font-weight: 300;
          margin-bottom: 28px;
        }

        /* Amount box */
        .amount-box {
          background: rgba(129,140,248,0.08);
          border: 1px solid rgba(129,140,248,0.2);
          border-radius: 10px;
          padding: 18px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
        }

        .amount-label {
          font-size: 12px;
          color: var(--muted);
          font-weight: 400;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        .amount-value {
          font-family: 'Playfair Display', serif;
          font-size: 24px;
          font-weight: 700;
          color: var(--electric);
        }

        /* Captcha */
        .captcha-section {
          background: rgba(8,13,46,0.5);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 18px 20px;
          margin-bottom: 20px;
        }

        .captcha-label {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--soft);
          margin-bottom: 12px;
        }

        .captcha-equation {
          font-family: 'Playfair Display', serif;
          font-size: 28px;
          font-weight: 700;
          color: var(--white);
          text-align: center;
          margin-bottom: 14px;
          letter-spacing: 0.05em;
        }

        .captcha-input {
          width: 100%;
          background: rgba(5,8,24,0.7);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 12px 14px;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          color: var(--white);
          outline: none;
          transition: all 0.2s;
          text-align: center;
          caret-color: var(--electric);
        }

        .captcha-input:focus {
          border-color: rgba(139,92,246,0.5);
          box-shadow: 0 0 0 3px rgba(124,58,237,0.1);
        }

        .captcha-input::placeholder { color: rgba(148,163,184,0.35); }

        .error-msg {
          background: rgba(239,68,68,0.1);
          border: 1px solid rgba(239,68,68,0.2);
          border-radius: 8px;
          padding: 12px 14px;
          font-size: 13px;
          color: #fca5a5;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .pay-btn {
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

        .pay-btn:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 8px 32px rgba(109,40,217,0.5);
        }

        .pay-btn:disabled { opacity: 0.6; cursor: not-allowed; }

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

        /* SUCCESS */
        .success-header {
          text-align: center;
          margin-bottom: 28px;
        }

        .success-icon {
          font-size: 40px;
          margin-bottom: 12px;
          animation: bounceIn 0.5s ease;
        }

        @keyframes bounceIn {
          0% { transform: scale(0.5); opacity: 0; }
          80% { transform: scale(1.1); }
          100% { transform: scale(1); opacity: 1; }
        }

        .success-title {
          font-family: 'Playfair Display', serif;
          font-size: 24px;
          font-weight: 900;
          color: var(--white);
          margin-bottom: 6px;
        }

        .success-sub {
          font-size: 14px;
          color: var(--muted);
          font-weight: 300;
        }

        .qr-panel {
          background: rgba(8,13,46,0.5);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 22px;
          margin-bottom: 16px;
          text-align: center;
        }

        .qr-panel-title {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--soft);
          margin-bottom: 18px;
        }

        .qr-wrap {
          display: inline-block;
          background: white;
          padding: 16px;
          border-radius: 10px;
          box-shadow: 0 0 24px rgba(129,140,248,0.2);
        }

        .download-btn {
          width: 100%;
          background: rgba(34,197,94,0.1);
          border: 1px solid rgba(34,197,94,0.25);
          color: #86efac;
          padding: 14px;
          border-radius: 8px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          margin-top: 8px;
        }

        .download-btn:hover {
          background: rgba(34,197,94,0.18);
          border-color: rgba(34,197,94,0.4);
          transform: translateY(-1px);
        }

        @media (max-width: 480px) {
          .pay-card { padding: 36px 24px; }
        }
      `}</style>

      <div className="pay-root">
        <div className="pay-card">
          <div className="pay-brand">
            <div className="pay-brand-mark">⚡</div>
            <span className="pay-brand-name">Symposium OS</span>
          </div>

          {!paymentSuccess ? (
            <>
              <h1 className="pay-title">Confirm Payment</h1>
              <p className="pay-subtitle">Complete the verification to finalize your registration</p>

              <div className="amount-box">
                <span className="amount-label">Total Due</span>
                <span className="amount-value">₹{amount}</span>
              </div>

              <div className="captcha-section">
                <div className="captcha-label">Security Check</div>
                <div className="captcha-equation">{num1} + {num2} = ?</div>
                <input
                  className="captcha-input"
                  type="number"
                  placeholder="Enter answer"
                  value={captchaAnswer}
                  onChange={e => setCaptchaAnswer(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && handlePayment()}
                />
              </div>

              {error && <div className="error-msg">⚠ {error}</div>}

              <button className="pay-btn" onClick={handlePayment} disabled={loading}>
                {loading && <span className="spinner" />}
                {loading ? "Processing..." : "Confirm Payment →"}
              </button>
            </>
          ) : (
            <>
              <div className="success-header">
                <div className="success-icon">🎉</div>
                <h1 className="success-title">Payment Successful</h1>
                <p className="success-sub">Your QR tickets are ready below</p>
              </div>

              {eventQr && (
                <div className="qr-panel">
                  <div className="qr-panel-title">Event Entry QR</div>
                  <div className="qr-wrap">
                    <QRCode value={String(eventQr)} size={180} />
                  </div>
                </div>
              )}

              {foodQr && (
                <div className="qr-panel">
                  <div className="qr-panel-title">Food Access QR</div>
                  <div className="qr-wrap">
                    <QRCode value={String(foodQr)} size={180} />
                  </div>
                </div>
              )}

              {error && <div className="error-msg">⚠ {error}</div>}

              <button className="download-btn" onClick={handleDownload}>
                ↓ Download Full Ticket PDF
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default Payment;
