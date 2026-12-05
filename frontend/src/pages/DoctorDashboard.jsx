import { useEffect, useState } from "react";
import "./DoctorDashboard.css";
import {
  getDoctorDashboard,
  updateAppointmentStatus,
} from "../services/api";

function DoctorDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");

  async function handleAppointmentAction(appointmentId, action) {
  const message =
    action === "approve"
      ? "Are you sure you want to confirm this appointment?"
      : "Are you sure you want to reject this appointment?";

  if (!window.confirm(message)) return;

  try {
    await updateAppointmentStatus(appointmentId, action);

    const updatedData = await getDoctorDashboard();
    setDashboard(updatedData);

    alert(
      action === "approve"
        ? "Appointment confirmed successfully!"
        : "Appointment rejected successfully!"
    );
  } catch (err) {
    alert(err.message);
  }
}

  useEffect(() => {
    async function loadDashboard() {
      try {
        const data = await getDoctorDashboard();
        setDashboard(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  if (loading) return <p>Loading dashboard...</p>;
  if (error) return <p>{error}</p>;
  if (!dashboard) return null;

  const stats = [
    ["Total Appointments", dashboard.total_appointments],
    ["Pending", dashboard.pending_appointments],
    ["Confirmed", dashboard.confirmed_appointments],
    ["Completed", dashboard.completed_appointments],
    ["Rejected", dashboard.rejected_appointments],
    ["Cancelled", dashboard.cancelled_appointments],
  ];
  const filteredAppointments = dashboard.appointments.filter(
    (appointment) => {
      const matchesStatus =
        statusFilter === "ALL" ||
        appointment.status === statusFilter;

      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        appointment.patient_name.toLowerCase().includes(search) ||
        appointment.patient_phone.toLowerCase().includes(search);

        return matchesStatus && matchesSearch;
    }
  );
  return (
    <div className="doctor-dashboard">
      <h1>Doctor Dashboard</h1>
      <h2>Welcome, Dr. {dashboard.doctor_name}</h2>

      <div className="dashboard-stats">
        {stats.map(([title, value]) => (
          <div className="stat-card" key={title}>
            <h3>{title}</h3>
            <p>{value}</p>
          </div>
        ))}
      </div>

      <h2>My Appointments</h2>
      <div className="appointment-search">
        <input
          type="text"
          placeholder="Search by patient name or phone number..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="appointment-filters">
        {["ALL", "PENDING", "CONFIRMED", "REJECTED"].map((status) => (
          <button
            key={status}
            className={`filter-btn ${
              statusFilter === status ? "active" : ""
            }`}
            onClick={() => setStatusFilter(status)}
          >
            {status === "ALL" ? "All" : status}
          </button>
        ))}
      </div>

      <div className="appointment-table-wrapper">
        <table className="appointment-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Phone</th>
              <th>Date</th>
              <th>Time</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredAppointments.map((appointment) => (
              <tr key={appointment.id}>
                <td>{appointment.patient_name}</td>
                <td>{appointment.patient_phone}</td>
                <td>{appointment.appointment_date}</td>
                <td>{appointment.appointment_time}</td>
                <td>{appointment.reason}</td>
                <td>
                  <span className={`status-badge ${appointment.status.toLowerCase()}`}>
                    {appointment.status}
                  </span>
                </td>
                <td>
                  {appointment.status === "PENDING" ? (
                    <div className="appointment-actions">
                      <button
                        className="confirm-btn"
                        onClick={() =>
                          handleAppointmentAction(appointment.id, "approve")
                        }
                      >
                        Confirm
                      </button>

                      <button
                        className="reject-btn"
                        onClick={() =>
                          handleAppointmentAction(appointment.id, "reject")
                        }
                      >
                        Reject
                      </button>
                    </div>
                  ) : (
                    <span>-</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DoctorDashboard;
