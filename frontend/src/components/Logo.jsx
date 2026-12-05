import healthcareLogo from '../assets/images/healthcare-logo.svg'
import './Logo.css'

function Logo() {
  return (
    <div className="logo">
      <img
        src={healthcareLogo}
        alt="HealthCare - Your Health, Our Priority"
      />
    </div>
  )
}

export default Logo
