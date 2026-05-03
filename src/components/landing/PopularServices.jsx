import React, { useState } from "react";

function PopularServices() {
  const [bookingId, setBookingId] = useState(null);

  const services = [
    {
      id: 1,
      title: "Professional Logo Design",
      provider: "Sarah Johnson",
      price: 250,
      rating: 4.9,
      reviews: 324,
      image: "🎨",
      category: "Design",
      duration: "3-5 days",
    },
    {
      id: 2,
      title: "Website Development",
      provider: "Alex Chen",
      price: 1500,
      rating: 4.8,
      reviews: 287,
      image: "💻",
      category: "Development",
      duration: "2-4 weeks",
    },
    {
      id: 3,
      title: "Blog Writing Service",
      provider: "Emma Rodriguez",
      price: 50,
      rating: 4.9,
      reviews: 156,
      image: "✍️",
      category: "Writing",
      duration: "24 hours",
    },
    {
      id: 4,
      title: "Social Media Strategy",
      provider: "Michael Park",
      price: 400,
      rating: 4.7,
      reviews: 198,
      image: "📱",
      category: "Marketing",
      duration: "1 week",
    },
    {
      id: 5,
      title: "Mobile App Design",
      provider: "Sarah Johnson",
      price: 800,
      rating: 4.9,
      reviews: 215,
      image: "📲",
      category: "Design",
      duration: "2 weeks",
    },
    {
      id: 6,
      title: "Email Marketing Campaign",
      provider: "Michael Park",
      price: 300,
      rating: 4.8,
      reviews: 142,
      image: "📧",
      category: "Marketing",
      duration: "5 days",
    },
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Popular{" "}
            <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Check out the most booked services on our platform
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="group relative bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 rounded-xl overflow-hidden hover:border-indigo-500/50 transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/20 animate-in fade-in slide-in-from-bottom"
            >
              {/* Image */}
              <div className="h-48 bg-gradient-to-br from-indigo-600/30 to-purple-600/30 flex items-center justify-center text-6xl overflow-hidden relative">
                <div className="transform group-hover:scale-110 transition-transform duration-300">
                  {service.image}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Category */}
                <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
                  {service.category}
                </span>

                {/* Title */}
                <h3 className="text-lg font-bold text-white mt-2 mb-2">
                  {service.title}
                </h3>

                {/* Provider */}
                <p className="text-sm text-gray-400 mb-3">
                  by {service.provider}
                </p>

                {/* Duration */}
                <p className="text-sm text-gray-500 mb-3">
                  ⏱️ {service.duration}
                </p>

                {/* Rating */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-yellow-400">⭐ {service.rating}</span>
                    <span className="text-gray-500 text-sm">
                      ({service.reviews})
                    </span>
                  </div>
                </div>

                {/* Price & Button */}
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-indigo-400">
                    ${service.price}
                  </div>
                  <button
                    onClick={() => setBookingId(service.id)}
                    className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
                      bookingId === service.id
                        ? "bg-green-600 text-white"
                        : "bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-lg"
                    }`}
                  >
                    {bookingId === service.id ? "✓ Booked" : "Book Now"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PopularServices;
