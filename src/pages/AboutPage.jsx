function AboutPage() {
  return (
    <main className="page page-top">
      <section className="card card-wide about-card">
        <h1>About</h1>
        <p>
          The Multi-client Service Platform helps users discover and book
          trusted services from different providers in one place.
        </p>
        <p>
          It connects customers, merchants, and administrators through a secure
          and scalable service marketplace.
        </p>
        <div className="about-points">
          <div className="about-point">
            <h2>Verified Providers</h2>
            <p>Only trusted merchants can publish services on the platform.</p>
          </div>
          <div className="about-point">
            <h2>Fast Booking</h2>
            <p>Users can quickly browse, compare, and book services.</p>
          </div>
          <div className="about-point">
            <h2>Scalable Foundation</h2>
            <p>Built with MERN architecture for reliable growth.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default AboutPage;
