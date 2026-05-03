import { Link } from "react-router-dom";

function AuthLayout({
  title,
  subtitle,
  children,
  alternateText,
  alternateLink,
  alternateAction,
}) {
  return (
    <section className="page page-top">
      <section className="auth-shell">
        <aside className="auth-brand-panel" aria-hidden="true">
          <p className="hero-kicker">Multi-client Service Platform</p>
          <h2>Secure access to your services marketplace.</h2>
          <p>
            Manage bookings, publish services, and connect customers with
            trusted professionals.
          </p>
        </aside>

        <section className="card auth-card">
          <h1>{title}</h1>
          <p>{subtitle}</p>
          {children}
          <div className="link-row">
            {alternateText} <Link to={alternateLink}>{alternateAction}</Link>
          </div>
        </section>
      </section>
    </section>
  );
}

export default AuthLayout;
