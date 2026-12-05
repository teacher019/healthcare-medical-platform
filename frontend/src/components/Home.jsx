import { useEffect, useState } from 'react'
import { getHomepageContent } from '../services/api'
import './Home.css'

function Home() {
  const [content, setContent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadHomepage() {
      try {
        const data = await getHomepageContent()
        setContent(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadHomepage()
  }, [])

  if (loading) {
    return <section className="hero">Loading homepage...</section>
  }

  if (error || !content) {
    return (
      <section className="hero">
        <p>Homepage content could not be loaded.</p>
      </section>
    )
  }

  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-tag">
          {content.subtitle}
        </span>

        <h1>{content.title}</h1>

        <p>{content.description}</p>

        <div className="hero-buttons">
          <a
            href={content.primary_button_link}
            className="primary-btn"
          >
            {content.primary_button_text}
          </a>

          <a
            href={content.secondary_button_link}
            className="secondary-btn"
          >
            {content.secondary_button_text}
          </a>
        </div>

        <div className="hero-features">
          <div>
            <strong>Expert Doctors</strong>
            <span>Professional Care</span>
          </div>

          <div>
            <strong>Easy Booking</strong>
            <span>Quick Appointments</span>
          </div>

          <div>
            <strong>Trusted Care</strong>
            <span>Patient First</span>
          </div>
        </div>
      </div>

      <div className="hero-image-gallery">
        {content.hero_images.map((image, index) => (
          <img
            key={image.id}
            src={image.image}
            alt={image.alt_text || image.title}
            className={
              index === 0
                ? 'main-medical-image'
                : 'small-medical-image'
            }
          />
        ))}
      </div>
    </section>
  )
}

export default Home
