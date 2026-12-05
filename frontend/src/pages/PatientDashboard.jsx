import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getPatientAppointments,
  getCurrentUser,
} from "../services/api";
import "./PatientDashboard.css";

function PatientDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      try {
        const [appointmentData, userData] = await Promise.all([
          getPatientAppointments(),
          getCurrentUser(),
        ]);

        const appointmentList = Array.isArray(appointmentData)
          ? appointmentData
          : appointmentData.results || [];

        setAppointments(appointmentList);
        setUser(userData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  const activeAppointments = appointments.filter(
    (item) =>
      item.status === "PENDING" ||
      item.status === "CONFIRMED"
  );

  const historyAppointments = appointments.filter(
    (item) =>
      item.status === "COMPLETED" ||
      item.status === "REJECTED" ||
      item.status === "CANCELLED"
  );

  if (loading) {
    return <div className="patient-dashboard">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="patient-dashboard error-message">{error}</div>;
  }

  return (
    <div className="patient-dashboard">
      <div className="patient-dashboard-header">
        <div>
          <h1>Patient Dashboard</h1>
          <p>
            Welcome, {user?.full_name || user?.username || "Patient"}
          </p>
        </div>

        <Link to="/appointment" className="book-appointment-btn">
          Book Appointment
        </Link>
      </div>

      <div className="patient-dashboard-cards">
        <div className="dashboard-card">
          <h3>My Appointments</h3>
          <h2>{activeAppointments.length}</h2>
          <p>Pending and confirmed appointments</p>
        </div>

        <div className="dashboard-card">
          <h3>Appointment History</h3>
          <h2>{historyAppointments.length}</h2>
          <p>Previous appointment records</p>
        </div>

        <div className="dashboard-card">
          <h3>Total Appointments</h3>
          <h2>{appointments.length}</h2>
          <p>All your appointments</p>
        </div>
      </div>

      <section className="patient-section">
        <h2>My Appointments</h2>

        {activeAppointments.length === 0 ? (
          <p>You have no active appointments.</p>
        ) : (
          <div className="patient-appointment-list">
            {activeAppointments.map((appointment) => (
              <div className="patient-appointment-card" key={appointment.id}>
                <h3>{appointment.doctor_name || "Doctor"}</h3>
                <p>
                  <strong>Date:</strong> {appointment.appointment_date}
                </p>
                <p>
                  <strong>Time:</strong> {appointment.appointment_time}
                </p>
                <p>
                  <strong>Reason:</strong> {appointment.reason || "N/A"}
                </p>
                <span className={`status-badge ${appointment.status.toLowerCase()}`}>
                  {appointment.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="patient-section">
        <h2>Appointment History</h2>

        {historyAppointments.length === 0 ? (
          <p>No previous appointment history.</p>
        ) : (
          <div className="patient-appointment-list">
            {historyAppointments.map((appointment) => (
              <div className="patient-appointment-card" key={appointment.id}>
                <h3>{appointment.doctor_name || "Doctor"}</h3>
                <p>
                  <strong>Date:</strong> {appointment.appointment_date}
                </p>
                <p>
                  <strong>Time:</strong> {appointment.appointment_time}
                </p>
                <p>
                  <strong>Reason:</strong> {appointment.reason || "N/A"}
                </p>
                <span className={`status-badge ${appointment.status.toLowerCase()}`}>
                  {appointment.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="patient-section">
        <h2>My Profile</h2>

        <div className="patient-profile-card">
          <p><strong>Name:</strong> {user?.full_name || "N/A"}</p>
          <p><strong>Username:</strong> {user?.username || "N/A"}</p>
          <p><strong>Email:</strong> {user?.email || "N/A"}</p>
          <p><strong>Role:</strong> {user?.role || "N/A"}</p>
        </div>
      </section>

      <div className="patient-status-link">
        <Link to="/check-status">
          Check Appointment Status using Booking ID
        </Link>
      </div>
    </div>
  );
}

export default PatientDashboard;