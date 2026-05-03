import { useEffect, useState } from "react";
import ServiceCard from "../components/ServiceCard";
import { useNavigate } from "react-router-dom";
import { useToast } from "../components/toastContext";
import { createBooking, getServices } from "../services/api";

function ServicesPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionMessage, setActionMessage] = useState("");
  const [bookingLoadingId, setBookingLoadingId] = useState("");

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        const response = await getServices();
        setServices(response);
      } catch (apiError) {
        setError(
          apiError?.response?.data?.message ||
            "Failed to fetch services. Please try again.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const handleBookNow = async (serviceId) => {
    const token = localStorage.getItem("token");

    if (!token) {
      setActionMessage("Please login to book a service.");
      showToast("Please login to book a service.", "error");
      navigate("/login");
      return;
    }

    try {
      setBookingLoadingId(serviceId);
      setActionMessage("");
      await createBooking({ serviceId }, token);
      setActionMessage("Booking created successfully.");
      showToast("Booking created successfully.", "success");
    } catch (apiError) {
      setActionMessage(
        apiError?.response?.data?.message ||
          "Failed to create booking. Please try again.",
      );
      showToast(
        apiError?.response?.data?.message ||
          "Failed to create booking. Please try again.",
        "error",
      );
    } finally {
      setBookingLoadingId("");
    }
  };

  return (
    <main className="page page-top">
      <section className="card card-wide">
        <h1>Services</h1>
        <p>Browse curated services from trusted providers.</p>

        {loading ? (
          <div className="skeleton-grid" aria-label="loading services">
            {Array.from({ length: 6 }).map((_, index) => (
              <div className="service-card skeleton-card" key={index}>
                <div className="skeleton skeleton-image" />
                <div className="skeleton skeleton-line skeleton-line-lg" />
                <div className="skeleton skeleton-line" />
                <div className="skeleton skeleton-line skeleton-line-sm" />
                <div className="skeleton skeleton-line skeleton-line-md" />
              </div>
            ))}
          </div>
        ) : null}
        {error ? <div className="message error">{error}</div> : null}
        {actionMessage ? <div className="message">{actionMessage}</div> : null}

        {!loading && !error && services.length === 0 ? (
          <div className="message">No services available yet.</div>
        ) : null}

        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard
              key={service._id}
              service={service}
              onBookNow={handleBookNow}
              onViewDetails={(id) => navigate(`/service/${id}`)}
              bookingLoadingId={bookingLoadingId}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default ServicesPage;
