import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import "./Appointment.css";

const API_URL = "http://127.0.0.1:8001";

function Appointment() {
  const [searchParams] = useSearchParams();
  const doctorId = searchParams.get("doctor");

  const [doctors, setDoctors] = useState([]);
  const [formData, setFormData] = useState({
    patient_name: "",
    patient_phone: "",
    doctor: doctorId || "",
    appointment_date: "",
    appointment_time: "",
    reason: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await fetch(`${API_URL}/api/doctors/`);
        if (!response.ok) throw new Error("Could not load doctors.");

        const data = await response.json();
        setDoctors(data);

        if (!doctorId && data.length > 0) {
          setFormData((previous) => ({
            ...previous,
            doctor: String(data[0].id),
          }));
        }
      } catch (error) {
        setMessage(error.message);
      }
    };

    fetchDoctors();
  }, [doctorId]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setBooking(null);

    try {
      const response = await fetch(`${API_URL}/api/appointments/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          doctor: Number(formData.doctor),
          appointment_time: `${formData.appointment_time}:00`,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        const errorText =
          typeof data === "object"
            ? Object.entries(data)
                .map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(", ") : value}`)
                .join(" | ")
            : "Appointment booking failed.";

        throw new Error(errorText);
      }

      setBooking(data);
      setFormData((previous) => ({
        ...previous,
        patient_name: "",
        patient_phone: "",
        appointment_date: "",
        appointment_time: "",
        reason: "",
      }));
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (booking) {
    return (
      <main className="appointment-page">
        <div className="appointment-success">
          <div className="success-icon">✓</div>
          <h1>Appointment Request Submitted!</h1>
          <p>Your appointment request has been received.</p>

          <div className="booking-id-box">
            <span>Your Booking ID</span>
            <strong>{booking.booking_id}</strong>
          </div>

          <p className="pending-message">
            Status: <strong>{booking.status || "PENDING"}</strong>
          </p>

          <p>Please save your Booking ID to check your appointment status later.</p>

          <Link to="/doctors" className="appointment-back-button">
            Back to Doctors
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="appointment-page">
      <div className="appointment-container">
        <div className="appointment-heading">
          <span>BOOK YOUR VISIT</span>
          <h1>Book an Appointment</h1>
          <p>Fill in your information to request an appointment.</p>
        </div>

        <form className="appointment-form" onSubmit={handleSubmit}>
          <div className="appointment-field">
            <label htmlFor="patient_name">Patient Name</label>
            <input
              id="patient_name"
              type="text"
              name="patient_name"
              value={formData.patient_name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="appointment-field">
            <label htmlFor="patient_phone">Mobile Number</label>
            <input
              id="patient_phone"
              type="tel"
              name="patient_phone"
              value={formData.patient_phone}
              onChange={handleChange}
              placeholder="01XXXXXXXXX"
              required
            />
          </div>

          <div className="appointment-field">
            <label htmlFor="doctor">Select Doctor</label>
            <select
              id="doctor"
              name="doctor"
              value={formData.doctor}
              onChange={handleChange}
              required
            >
              <option value="">Choose a doctor</option>
              {doctors.map((doctor) => (
                <option key={doctor.id} value={doctor.id}>
                  {doctor.name} - {doctor.specialization}
                </option>
              ))}
            </select>
          </div>

          <div className="appointment-field">
            <label htmlFor="appointment_date">Appointment Date</label>
            <input
              id="appointment_date"
              type="date"
              name="appointment_date"
              value={formData.appointment_date}
              onChange={handleChange}
              min={new Date().toLocaleDateString("en-CA")}
              required
            />
          </div>

          <div className="appointment-field">
            <label htmlFor="appointment_time">Appointment Time</label>
            <input
              id="appointment_time"
              type="time"
              name="appointment_time"
              value={formData.appointment_time}
              onChange={handleChange}
              required
            />
          </div>

          <div className="appointment-field full-width">
            <label htmlFor="reason">Reason for Visit</label>
            <textarea
              id="reason"
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              placeholder="Briefly describe your health concern"
              rows="4"
              required
            />
          </div>

          {message && <p className="appointment-error">{message}</p>}

          <button
            type="submit"
            className="appointment-submit-button"
            disabled={loading || doctors.length === 0}
          >
            {loading ? "Submitting..." : "Submit Appointment Request"}
          </button>
        </form>
      </div>
    </main>
  );
}

export default Appointment;
