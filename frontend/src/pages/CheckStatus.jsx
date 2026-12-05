
import { useState } from "react";
import "./CheckStatus.css";

const API_URL = "http://127.0.0.1:8001";
const STORAGE_KEY = "healthcare_appointment_status";

function getSavedData() {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function CheckStatus() {
  const [savedData] = useState(getSavedData);

  const [bookingId, setBookingId] = useState(savedData.bookingId || "");
  const [phone, setPhone] = useState(savedData.phone || "");
  const [appointment, setAppointment] = useState(
    savedData.appointment || null
  );

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError("");
    setAppointment(null);
    sessionStorage.removeItem(STORAGE_KEY);

    try {
      const params = new URLSearchParams({
        booking_id: bookingId.trim(),
        phone: phone.trim(),
      });

      const response = await fetch(
        `${API_URL}/api/appointments/check-status/?${params.toString()}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Appointment not found.");
      }

      setAppointment(data);

      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          bookingId: bookingId.trim(),
          phone: phone.trim(),
          appointment: data,
        })
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    return `status-badge status-${status?.toLowerCase() || "pending"}`;
  };

  return (
    <main className="check-status-page">
      <div className="status-container">
        <div className="status-heading">
          <span>APPOINTMENT TRACKING</span>
          <h1>Check Appointment Status</h1>
          <p>
            Enter your Booking ID and mobile number to check your appointment.
          </p>
        </div>

        <form className="status-form" onSubmit={handleSubmit}>
          <div className="status-field">
            <label htmlFor="booking_id">Booking ID</label>
            <input
              id="booking_id"
              type="text"
              value={bookingId}
              onChange={(event) => setBookingId(event.target.value)}
              placeholder="Enter your Booking ID"
              required
            />
          </div>

          <div className="status-field">
            <label htmlFor="phone">Mobile Number</label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="01XXXXXXXXX"
              required
            />
          </div>

          {error && <p className="status-error">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Checking..." : "Check Appointment"}
          </button>
        </form>

        {appointment && (
          <section className="appointment-result">
            <h2>Appointment Details</h2>

            <div className="result-row">
              <span>Booking ID</span>
              <strong>{appointment.booking_id}</strong>
            </div>

            <div className="result-row">
              <span>Patient Name</span>
              <strong>{appointment.patient_name}</strong>
            </div>

            <div className="result-row">
              <span>Doctor Name</span>
              <strong>{appointment.doctor_name}</strong>
            </div>

            <div className="result-row">
              <span>Appointment Date</span>
              <strong>{appointment.appointment_date}</strong>
            </div>

            <div className="result-row">
              <span>Appointment Time</span>
              <strong>{appointment.appointment_time}</strong>
            </div>

            <div className="result-row">
              <span>Appointment Status</span>
              <strong className={getStatusClass(appointment.status)}>
                {appointment.status}
              </strong>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default CheckStatus;
