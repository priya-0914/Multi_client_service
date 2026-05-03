import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createBooking, getServiceById } from "../services/api";
import { useToast } from "../components/toastContext";

function ServiceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchService = async () => {
      try {
        setLoading(true);
        const data = await getServiceById(id);
        setService(data);
      } catch (apiError) {
        setError(
          apiError?.response?.data?.message ||
            "Failed to load service details.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [id]);

  const handleBookNow = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      showToast("Please login to book this service.", "error");
      navigate("/login");
      return;
    }

    try {
      setBookingLoading(true);
      await createBooking({ serviceId: id });
      showToast("Booking created successfully.", "success");
      navigate("/bookings");
    } catch (apiError) {
      showToast(
        apiError?.response?.data?.message || "Failed to create booking.",
        "error",
      );
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <main className="page page-top">
        <section className="card card-wide">Loading service details...</section>
      </main>
    );
  }

  if (error) {
    return (
      <main className="page page-top">
        <section className="card card-wide">
          <div className="message error">{error}</div>
        </section>
      </main>
    );
  }

  if (!service) {
    return null;
  }

  return (
    <main className="page page-top">
      <section className="card card-wide">
        <h1>{service.title}</h1>
        <p>{service.description}</p>

        <div className="profile-grid" style={{ marginTop: "1rem" }}>
          <div className="profile-panel">
            <p>
              <strong>Price:</strong> ${Number(service.price).toFixed(2)}
            </p>
            <p>
              <strong>Category:</strong> {service.category}
            </p>
          </div>
          <div className="profile-panel">
            <p>
              <strong>Provider:</strong> {service.providerId?.name || "N/A"}
            </p>
            <p>
              <strong>Email:</strong> {service.providerId?.email || "N/A"}
            </p>
          </div>
        </div>

        <div className="home-actions">
          <button
            className="btn"
            type="button"
            onClick={handleBookNow}
            disabled={bookingLoading}
          >
            {bookingLoading ? "Booking..." : "Book Now"}
          </button>
        </div>
      </section>
    </main>
  );
}

export default ServiceDetails;
