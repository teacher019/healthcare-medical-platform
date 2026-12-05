import { useEffect, useState } from 'react'
import {
  getAboutPageContent,
  getAboutSections,
} from '../services/api'
import './About.css'

function About() {
  const [content, setContent] = useState(null)
  const [sections, setSections] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadAbout() {
      try {
        const [aboutData, sectionData] = await Promise.all([
          getAboutPageContent(),
          getAboutSections(),
        ])

        setContent(aboutData)
        setSections(sectionData)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadAbout()
  }, [])

  if (loading) {
    return (
      <section className="about-loading">
        Loading About Us...
      </section>
    )
  }

  if (error || !content) {
    return (
      <section className="about-loading">
        <p>About page could not be loaded.</p>
      </section>
    )
  }

  return (
    <main className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-intro">
          <span className="about-eyebrow">
            {content.subtitle}
          </span>

          <h1>{content.title}</h1>

          <p>{content.description}</p>

          <div className="about-hero-actions">
            <a href="/appointment" className="about-primary-btn">
              Book Appointment
            </a>
            <a href="/doctors" className="about-secondary-btn">
              Meet Our Doctors
            </a>
          </div>
        </div>

        {content.image && (
          <div className="about-main-image">
            <img src={content.image} alt={content.title} />
          </div>
        )}
      </section>

      {/* Mission and Vision */}
      {(content.mission || content.vision) && (
        <section className="about-mission-vision">
          {content.mission && (
            <article className="about-info-card mission-card">
              <div className="about-card-icon">✦</div>
              <span>WHAT WE DO</span>
              <h2>Our Mission</h2>
              <p>{content.mission}</p>
            </article>
          )}

          {content.vision && (
            <article className="about-info-card vision-card">
              <div className="about-card-icon">◎</div>
              <span>WHERE WE ARE GOING</span>
              <h2>Our Vision</h2>
              <p>{content.vision}</p>
            </article>
          )}
        </section>
      )}

      {/* About Sections */}
      {sections.length > 0 && (
        <section className="about-sections-wrapper">
          <div className="about-section-heading">
            <span>WHY CHOOSE HEALTHCARE</span>
            <h2>Care That Puts You First</h2>
            <p>
              We are committed to making your healthcare journey
              easier, more convenient and more reliable.
            </p>
          </div>

          <div className="about-sections">
            {sections.map((section, index) => (
              <article className="about-section-card" key={section.id}>
                {section.image ? (
                  <div className="about-section-image">
                    <img src={section.image} alt={section.title} />
                  </div>
                ) : (
                  <div className="about-section-placeholder">
                    <span>0{index + 1}</span>
                  </div>
                )}

                <div className="about-section-content">
                  <span className="about-section-number">
                    0{index + 1}
                  </span>

                  <h3>{section.title}</h3>
                  <p>{section.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

    </main>
  )
}

export default About
