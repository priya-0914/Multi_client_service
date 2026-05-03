import { useCallback, useEffect, useState } from "react";
import { getProviderBookings, updateBookingStatus } from "../services/api";
import { useToast } from "../components/toastContext";

function MerchantBookingsPage() {
  const { showToast } = useToast();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionMessage, setActionMessage] = useState("");
  const [updatingId, setUpdatingId] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const fetchProviderBookings = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");
      if (!token) {
        setError("Please login as provider to manage bookings.");
        showToast("Please login as provider to manage bookings.", "error");
        return;
      }

      const data = await getProviderBookings();
      setBookings(data);
    } catch (apiError) {
      setError(
        apiError?.response?.data?.message ||
          "Failed to load provider bookings. Please try again.",
      );
      showToast(
        apiError?.response?.data?.message ||
          "Failed to load provider bookings. Please try again.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchProviderBookings();
  }, [fetchProviderBookings]);

  const handleStatusUpdate = async (bookingId, status) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Please login as provider to manage bookings.");
        showToast("Please login as provider to manage bookings.", "error");
        return;
      }

      setUpdatingId(bookingId);
      setActionMessage("");
      await updateBookingStatus(bookingId, status);
      setActionMessage("Booking status updated.");
      showToast("Booking status updated.", "success");
      await fetchProviderBookings();
    } catch (apiError) {
      setActionMessage(
        apiError?.response?.data?.message || "Failed to update booking status.",
      );
      showToast(
        apiError?.response?.data?.message || "Failed to update booking status.",
        "error",
      );
    } finally {
      setUpdatingId("");
    }
  };

  const filteredBookings = bookings.filter((booking) => {
    const serviceTitle = booking.serviceId?.title || "";
    const customerName = booking.userId?.name || "";
    const customerEmail = booking.userId?.email || "";

    const matchesSearch =
      serviceTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customerEmail.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ? true : booking.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <main className="page page-top">
      <section className="card card-wide">
        <h1>Manage Bookings</h1>
        <p>Review customer bookings and update status for your services.</p>

        {loading ? (
          <div className="skeleton-list" aria-label="loading provider bookings">
            {Array.from({ length: 3 }).map((_, index) => (
              <div className="booking-card skeleton-booking" key={index}>
                <div className="skeleton skeleton-line skeleton-line-lg" />
                <div className="skeleton skeleton-line skeleton-line-sm" />
                <div className="skeleton skeleton-pill" />
                <div className="skeleton skeleton-line skeleton-line-md" />
              </div>
            ))}
          </div>
        ) : null}
        {error ? <div className="message error">{error}</div> : null}
        {actionMessage ? <div className="message">{actionMessage}</div> : null}
        {!loading && !error && bookings.length === 0 ? (
          <div className="message">No bookings found for your services.</div>
        ) : null}

        <div className="merchant-toolbar">
          <input
            className="input"
            type="text"
            placeholder="Search by service, customer, or email"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
          <div className="status-tabs">
            {[
              { label: "All", value: "All" },
              { label: "Pending", value: "pending" },
              { label: "Accepted", value: "accepted" },
              { label: "Completed", value: "completed" },
            ].map((tab) => (
              <button
                key={tab.value}
                type="button"
                className={
                  statusFilter === tab.value
                    ? "status-tab status-tab-active"
                    : "status-tab"
                }
                onClick={() => setStatusFilter(tab.value)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <ul className="booking-cards">
          {filteredBookings.map((booking) => (
            <li className="booking-card" key={booking._id}>
              <div>
                <h2>{booking.serviceId?.title || "Service"}</h2>
                <p>Customer: {booking.userId?.name || "N/A"}</p>
                <p>Email: {booking.userId?.email || "N/A"}</p>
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
              <div className="booking-actions">
                <button
                  className="btn btn-secondary"
                  type="button"
                  onClick={() => handleStatusUpdate(booking._id, "pending")}
                  disabled={updatingId === booking._id}
                >
                  Mark Pending
                </button>
                <button
                  className="btn"
                  type="button"
                  onClick={() => handleStatusUpdate(booking._id, "completed")}
                  disabled={updatingId === booking._id}
                >
                  Mark Completed
                </button>
              </div>
            </li>
          ))}
        </ul>

        {!loading &&
        !error &&
        bookings.length > 0 &&
        filteredBookings.length === 0 ? (
          <div className="message">No bookings match your search/filter.</div>
        ) : null}
      </section>
    </main>
  );
}

export default MerchantBookingsPage;
