import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  return (
    <main className="page page-top">
      <section className="home-shell">
        <section className="hero-wrap">
          <div className="hero-left">
            <p className="hero-kicker">Trusted service marketplace</p>
            <h1>Find Your Home Services Expert</h1>
            <p>
              Book trusted professionals for all your home needs quickly and
              easily. Compare services, choose the right provider, and schedule
              with confidence.
            </p>

            <div className="home-actions">
              <button
                className="btn"
                type="button"
                onClick={() => navigate("/services")}
              >
                Explore Services
              </button>
            </div>
          </div>

          <div className="hero-right">
            <img
              src="/hero-illustration.png"
              alt="Team collaboration and project management illustration"
              className="hero-illustration-img"
            />
          </div>
        </section>

        <section className="home-stats" aria-label="platform statistics">
          <article className="stat-card">
            <h2>500+</h2>
            <p>Active Users</p>
          </article>
          <article className="stat-card">
            <h2>120+</h2>
            <p>Services Available</p>
          </article>
          <article className="stat-card">
            <h2>4.8/5</h2>
            <p>Customer Satisfaction</p>
          </article>
        </section>
      </section>
    </main>
  );
}

export default HomePage;
