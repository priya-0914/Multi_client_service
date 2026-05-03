function ProfilePage() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const initials = user?.name
    ? user.name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "MC";

  return (
    <main className="page page-top">
      <section className="card card-wide profile-card">
        <div className="profile-header">
          <div className="profile-avatar">{initials}</div>
          <div>
            <h1>Profile</h1>
            <p>Your account details and platform identity.</p>
          </div>
        </div>

        <div className="profile-grid">
          <section className="profile-panel">
            <h2>Personal Information</h2>
            <div className="profile-row">
              <strong>Name:</strong>
              <span>{user.name || "N/A"}</span>
            </div>
            <div className="profile-row">
              <strong>Email:</strong>
              <span>{user.email || "N/A"}</span>
            </div>
            <div className="profile-row">
              <strong>Role:</strong>
              <span>{user.role || "N/A"}</span>
            </div>
          </section>

          <section className="profile-panel">
            <h2>Account Summary</h2>
            <p>
              Keep your profile updated so customers and merchants can interact
              smoothly on the platform.
            </p>
            <p>
              Tip: use your merchant account to publish services and manage
              bookings efficiently.
            </p>
          </section>
        </div>
      </section>
    </main>
  );
}

export default ProfilePage;
