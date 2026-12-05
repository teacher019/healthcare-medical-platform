
import { useEffect, useState } from 'react'
import { getFeatureCards } from '../services/api'
import './WhyChooseUs.css'

function WhyChooseUs() {
  const [features, setFeatures] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadFeatures() {
      try {
        const data = await getFeatureCards()
        setFeatures(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadFeatures()
  }, [])

  return (
    <section className="why-section">
      <div className="why-heading">
        <span>WHY CHOOSE US</span>
        <h2>We Care About Your Health</h2>
        <p>
          Making quality healthcare accessible, simple
          and convenient for everyone.
        </p>
      </div>

      {loading && <p>Loading features...</p>}

      {error && (
        <p className="feature-error">
          Feature cards could not be loaded.
        </p>
      )}

      {!loading && !error && (
        <div className="features-grid">
          {features.map((feature) => (
            <div className="feature-card" key={feature.id}>
              <div className="feature-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default WhyChooseUs
