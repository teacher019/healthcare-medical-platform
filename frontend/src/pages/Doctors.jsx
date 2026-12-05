import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Doctors.css";

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8001/api/doctors/")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load doctors.");
        }
        return response.json();
      })
      .then((data) => {
        setDoctors(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to load doctors. Please try again later.");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="doctors-message">Loading doctors...</div>;
  }

  if (error) {
    return <div className="doctors-message doctors-error">{error}</div>;
  }

  return (
    <section className="doctors-page">
      <div className="doctors-header">
        <span>OUR MEDICAL TEAM</span>
        <h1>Meet Our Doctors</h1>
        <p>
          Find experienced and trusted doctors to support your healthcare
          journey.
        </p>
      </div>

      <div className="doctors-grid">
        {doctors.length === 0 ? (
          <p>No doctors available right now.</p>
        ) : (
          doctors.map((doctor) => (
            <article className="doctor-card" key={doctor.id}>
              <div className="doctor-image">
                {doctor.image ? (
                  <img
                    src={
                      doctor.image.startsWith("http")
                        ? doctor.image
                        : `http://127.0.0.1:8001${doctor.image}`
                    }
                    alt={doctor.name}
                  />
                ) : (
                  <div className="doctor-placeholder">Doctor</div>
                )}
              </div>

              <div className="doctor-info">
                {doctor.is_verified && (
                  <span className="verified-label">Verified Doctor</span>
                )}

                <h2>{doctor.name}</h2>
                <p className="doctor-specialization">
                  {doctor.specialization}
                </p>

                <p>{doctor.qualification}</p>
                <p>{doctor.experience_years} Years Experience</p>

                <div className="doctor-fee">
                  Consultation Fee: ৳{doctor.consultation_fee}
                </div>

                <div className="doctor-actions">
                  <Link
                    to={`/doctors/${doctor.id}`}
                    className="doctor-view-btn"
                  >
                    View Profile
                  </Link>

                  <Link
                    to="/appointment"
                    className="doctor-book-btn"
                  >
                    Book Appointment
                  </Link>
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

export default Doctors;
