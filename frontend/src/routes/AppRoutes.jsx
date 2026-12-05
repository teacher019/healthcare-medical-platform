import { Routes, Route } from "react-router-dom";

import HomePage from "../pages/HomePage";
import AboutPage from "../pages/AboutPage";
import Doctors from "../pages/Doctors";
import Login from "../pages/Login";
import PlaceholderPage from "../pages/PlaceholderPage";
import DoctorProfile from "../pages/DoctorProfile";
import Appointment from "../pages/Appointment";
import CheckStatus from "../pages/CheckStatus";
import DoctorDashboard from "../pages/DoctorDashboard";
import PatientDashboard from "../pages/PatientDashboard";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/doctors" element={<Doctors />} />
      <Route path="/login" element={<Login />} />

      <Route path="/appointment" element={<Appointment />} />

      <Route path="/check-status" element={<CheckStatus />} />
      <Route
        path="/contact"
        element={<PlaceholderPage title="Contact Us" />}
      />

      <Route path="/doctors/:id" element={<DoctorProfile />} />
      <Route
        path="/doctor-dashboard"
        element={<DoctorDashboard />}
      />
      <Route
        path="/patient-dashboard"
        element={<PatientDashboard />}
      />
    </Routes>
  );
}

export default AppRoutes;
