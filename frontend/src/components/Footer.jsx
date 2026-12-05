import { useEffect, useState } from 'react'
import { getFooterContent, getFooterLinks } from '../services/api'
import './Footer.css'

function Footer() {
  const [content, setContent] = useState(null)
  const [links, setLinks] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadFooter() {
      try {
        const [footerData, linkData] = await Promise.all([
          getFooterContent(),
          getFooterLinks(),
        ])

        setContent(footerData)
        setLinks(linkData)
      } catch (err) {
        setError(err.message)
      }
    }

    loadFooter()
  }, [])

  if (error) {
    return <footer className="footer"><p>Footer could not be loaded.</p></footer>
  }

  if (!content) {
    return <footer className="footer"><p>Loading footer...</p></footer>
  }

  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-about">
          <h2>{content.title}</h2>
          <p>{content.description}</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            {links.map((item) => (
              <li key={item.id}>
                <a href={item.link}>{item.title}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          {content.phone && <p>Phone: {content.phone}</p>}
          {content.email && (
            <p>
              Email: <a href={`mailto:${content.email}`}>{content.email}</a>
            </p>
          )}
          {content.address && <p>Address: {content.address}</p>}
        </div>

        <div className="footer-social">
          <h3>Follow Us</h3>
          {content.facebook_url && (
            <a href={content.facebook_url} target="_blank" rel="noreferrer">Facebook</a>
          )}
          {content.instagram_url && (
            <a href={content.instagram_url} target="_blank" rel="noreferrer">Instagram</a>
          )}
          {content.youtube_url && (
            <a href={content.youtube_url} target="_blank" rel="noreferrer">YouTube</a>
          )}
          {content.linkedin_url && (
            <a href={content.linkedin_url} target="_blank" rel="noreferrer">LinkedIn</a>
          )}
        </div>

      </div>

      <div className="footer-bottom">
        <p>{content.copyright_text}</p>
      </div>
    </footer>
  )
}

export default Footer
