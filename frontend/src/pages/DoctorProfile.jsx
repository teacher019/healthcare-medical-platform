import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./DoctorProfile.css";

const API_URL = "http://127.0.0.1:8001";

function DoctorProfile() {
  const { id } = useParams();

  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/api/doctors/${id}/`);

        if (!response.ok) {
          throw new Error("Doctor profile could not be found.");
        }

        const data = await response.json();
        setDoctor(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctor();
  }, [id]);

  if (loading) {
    return <div className="profile-message">Loading doctor profile...</div>;
  }

  if (error || !doctor) {
    return (
      <div className="profile-message">
        <h2>Doctor Profile Not Found</h2>
        <p>{error || "Please try again later."}</p>
        <Link to="/doctors" className="back-button">
          Back to Doctors
        </Link>
      </div>
    );
  }

  const imageUrl = doctor.image
    ? doctor.image.startsWith("http")
      ? doctor.image
      : `${API_URL}${doctor.image}`
    : null;

  return (
    <main className="doctor-profile-page">
      <div className="profile-container">
        <Link to="/doctors" className="profile-back-link">
          ← Back to Doctors
        </Link>

        <section className="doctor-profile-card">
          <div className="doctor-profile-image">
            {imageUrl ? (
              <img src={imageUrl} alt={doctor.name} />
            ) : (
              <div className="profile-image-placeholder">Doctor</div>
            )}
          </div>

          <div className="doctor-profile-info">
            {doctor.is_verified && (
              <span className="profile-verified">✓ Verified Doctor</span>
            )}

            <h1>{doctor.name}</h1>
            <h2>{doctor.specialization}</h2>

            <div className="profile-details">
              <p>
                <strong>Qualification:</strong>{" "}
                {doctor.qualification || "Not provided"}
              </p>

              <p>
                <strong>Experience:</strong>{" "}
                {doctor.experience_years ?? 0} Years
              </p>

              <p>
                <strong>Consultation Fee:</strong> ৳
                {doctor.consultation_fee}
              </p>

              <p>
                <strong>Chamber Address:</strong>{" "}
                {doctor.chamber_address || "Not provided"}
              </p>
            </div>

            <div className="profile-bio">
              <h3>About Doctor</h3>
              <p>{doctor.bio || "No biography available."}</p>
            </div>

            <Link to="/appointment" className="profile-book-button">
              Book Appointment
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

export default DoctorProfile;
