import { useCallback, useEffect, useState } from "react";
import { getUserBookings } from "../services/api";
import { useToast } from "../components/toastContext";

function MyBookingsPage() {
  const { showToast } = useToast();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBookings = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");
      if (!token) {
        setError("Please login to view bookings.");
        showToast("Please login to view bookings.", "error");
        return;
      }

      const data = await getUserBookings();
      setBookings(data);
    } catch (apiError) {
      setError(
        apiError?.response?.data?.message ||
          "Failed to load bookings. Please try again.",
      );
      showToast(
        apiError?.response?.data?.message ||
          "Failed to load bookings. Please try again.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  return (
    <main className="page page-top">
      <section className="card card-wide">
        <h1>My Bookings</h1>
        <p>Track your active and completed service bookings.</p>

        {loading ? (
          <div className="skeleton-list" aria-label="loading bookings">
            {Array.from({ length: 3 }).map((_, index) => (
              <div className="booking-card skeleton-booking" key={index}>
                <div className="skeleton skeleton-line skeleton-line-lg" />
                <div className="skeleton skeleton-line skeleton-line-sm" />
                <div className="skeleton skeleton-pill" />
              </div>
            ))}
          </div>
        ) : null}
        {error ? <div className="message error">{error}</div> : null}
        {!loading && !error && bookings.length === 0 ? (
          <div className="message">No bookings available yet.</div>
        ) : null}

        <ul className="booking-cards">
          {bookings.map((booking) => (
            <li className="booking-card" key={booking._id}>
              <div>
                <h2>{booking.serviceId?.title || "Service"}</h2>
                <p>Booking ID: {booking._id}</p>
              </div>
              <div>
                <p>Date</p>
                <strong>
                  {new Date(booking.createdAt).toLocaleDateString()}
                </strong>
              </div>
              <div>
                <span
                  className={`status-badge ${
                    booking.status === "completed"
                      ? "status-completed"
                      : "status-pending"
                  }`}
                >
                  {booking.status}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default MyBookingsPage;
