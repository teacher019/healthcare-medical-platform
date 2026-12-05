function PlaceholderPage({ title, description }) {
  return (
    <section className="placeholder-page">
      <div className="placeholder-content">
        <span>HEALTHCARE PLATFORM</span>
        <h1>{title}</h1>
        <p>{description}</p>
        <p>We are working to bring this service to you.</p>
      </div>
    </section>
  )
}

export default PlaceholderPage
