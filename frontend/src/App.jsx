import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Scanner from "./pages/Scanner";
import ScannerPage from "./pages/ScannerPage";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import ParticipantEvents from "./pages/ParticipantEvents";
import Payment from "./pages/Payment";
import ManageEvents from "./pages/ManageEvents";
import ScanHistory from "./pages/ScanHistory";

import EventDashboard from "./pages/EventDashboard";
import EventOverview from "./pages/EventOverview";
import EventAnalytics from "./pages/EventAnalytics";

function App() {
  const role = localStorage.getItem("role");

  return (
    <Router>
      <Routes>

        {/* ===================== */}
        {/* Public Routes */}
        {/* ===================== */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ===================== */}
        {/* Admin Routes */}
        {/* ===================== */}
        <Route
          path="/dashboard"
          element={
            role === "admin"
              ? <Dashboard />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/manage"
          element={
            role === "admin"
              ? <ManageEvents />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/scan-history"
          element={
            role === "admin"
              ? <ScanHistory />
              : <Navigate to="/login" />
          }
        />

        {/* ===================== */}
        {/* Legacy Scanner Route */}
        {/* ===================== */}
        <Route
          path="/scanner"
          element={
            role === "admin" || role === "scanner"
              ? <Scanner />
              : <Navigate to="/login" />
          }
        />

        {/* ===================== */}
        {/* ✅ EVENT PORTAL (Nested) */}
        {/* ===================== */}
        <Route
          path="/event/:eventId"
          element={
            role === "admin" || role === "event_staff"
              ? <EventDashboard />
              : <Navigate to="/login" />
          }
        >
          <Route index element={<EventOverview />} />
          <Route path="scanner" element={<ScannerPage />} />
          <Route path="history" element={<ScanHistory />} />
          <Route path="analytics" element={<EventAnalytics />} />
        </Route>

        {/* ===================== */}
        {/* Participant Routes */}
        {/* ===================== */}
        <Route
          path="/events"
          element={
            role === "participant"
              ? <ParticipantEvents />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/payment/:registrationId"
          element={
            role === "participant"
              ? <Payment />
              : <Navigate to="/login" />
          }
        />

        {/* ===================== */}
        {/* Fallback */}
        {/* ===================== */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </Router>
  );
}

export default App;