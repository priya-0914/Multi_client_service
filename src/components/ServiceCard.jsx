function ServiceCard({ service, onBookNow, bookingLoadingId, onViewDetails }) {
  const isBooking = bookingLoadingId === service._id;

  return (
    <article className="service-card">
      {service.image ? (
        <img
          className="service-image"
          src={service.image}
          alt={service.title}
        />
      ) : null}

      <div>
        <h2>{service.title}</h2>
        <p className="service-meta">Category: {service.category}</p>
        {service.providerId?.name ? (
          <p className="service-meta">Provider: {service.providerId.name}</p>
        ) : null}
        <p className="service-desc">{service.description}</p>
      </div>

      <div className="service-actions">
        <div className="price-badge">${Number(service.price).toFixed(2)}</div>
        {onViewDetails ? (
          <button
            className="btn btn-secondary"
            type="button"
            onClick={() => onViewDetails(service._id)}
          >
            Details
          </button>
        ) : null}
        <button
          className="btn"
          type="button"
          onClick={() => onBookNow(service._id)}
          disabled={isBooking}
        >
          {isBooking ? "Booking..." : "Book Now"}
        </button>
      </div>
    </article>
  );
}

export default ServiceCard;
