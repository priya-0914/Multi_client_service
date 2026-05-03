import React from "react";

function Providers() {
  const providers = [
    {
      name: "Sarah Johnson",
      role: "UX/UI Designer",
      rating: 4.9,
      reviews: 324,
      image: "👩‍💼",
      services: ["Figma", "Web Design", "Mobile UI"],
      badge: "Top Rated",
    },
    {
      name: "Alex Chen",
      role: "Full Stack Developer",
      rating: 4.8,
      reviews: 287,
      image: "👨‍💻",
      services: ["React", "Node.js", "Database"],
      badge: "Expert",
    },
    {
      name: "Emma Rodriguez",
      role: "Content Writer",
      rating: 4.9,
      reviews: 156,
      image: "👩‍🎓",
      services: ["Blog Posts", "Copywriting", "SEO"],
      badge: "Top Rated",
    },
    {
      name: "Michael Park",
      role: "Social Media Manager",
      rating: 4.7,
      reviews: 198,
      image: "👨‍🎨",
      services: ["Instagram", "TikTok", "Analytics"],
      badge: "",
    },
  ];

  return (
    <section id="providers" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured{" "}
            <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
              Providers
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Meet our top-rated professionals ready to help you
          </p>
        </div>

        {/* Providers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {providers.map((provider, idx) => (
            <div
              key={idx}
              className="group relative bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 rounded-xl p-6 overflow-hidden hover:border-indigo-500/50 transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/20 animate-in fade-in slide-in-from-bottom"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              {/* Badge */}
              {provider.badge && (
                <div className="absolute top-4 right-4 px-3 py-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-semibold rounded-full">
                  {provider.badge}
                </div>
              )}

              {/* Content */}
              <div className="text-center">
                {/* Avatar */}
                <div className="text-7xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {provider.image}
                </div>

                {/* Name & Role */}
                <h3 className="text-xl font-bold text-white mb-1">
                  {provider.name}
                </h3>
                <p className="text-indigo-400 text-sm mb-4">{provider.role}</p>

                {/* Rating */}
                <div className="flex items-center justify-center gap-2 mb-4">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={i < Math.floor(provider.rating) ? "⭐" : "☆"}
                      >
                        ⭐
                      </span>
                    ))}
                  </div>
                  <span className="text-sm text-gray-400">
                    {provider.rating} ({provider.reviews})
                  </span>
                </div>

                {/* Services */}
                <div className="flex flex-wrap gap-2 justify-center mb-4">
                  {provider.services.map((service, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs rounded-full"
                    >
                      {service}
                    </span>
                  ))}
                </div>

                {/* Button */}
                <button className="w-full px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold text-sm hover:shadow-lg transition-all">
                  Hire Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-3 border-2 border-indigo-500/50 text-white rounded-lg font-semibold hover:bg-indigo-500/10 transition-all">
            View All Providers →
          </button>
        </div>
      </div>
    </section>
  );
}

export default Providers;
