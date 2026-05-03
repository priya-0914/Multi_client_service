import React, { useEffect, useState } from "react";

function Services() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    });
    const element = document.getElementById("services");
    if (element) observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const serviceCategories = [
    { icon: "🎨", name: "Design", color: "from-blue-500 to-cyan-500" },
    { icon: "💻", name: "Development", color: "from-purple-500 to-pink-500" },
    { icon: "✍️", name: "Writing", color: "from-orange-500 to-red-500" },
    { icon: "🧹", name: "Cleaning", color: "from-green-500 to-emerald-500" },
    { icon: "🏋️", name: "Fitness", color: "from-red-500 to-orange-500" },
    { icon: "🔧", name: "Repairs", color: "from-indigo-500 to-blue-500" },
    { icon: "📸", name: "Photography", color: "from-pink-500 to-purple-500" },
    {
      icon: "🏠",
      name: "Home Services",
      color: "from-yellow-500 to-orange-500",
    },
  ];

  return (
    <section id="services" className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in slide-in-from-top duration-500">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Browse by{" "}
            <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
              Service
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            From design to development, cleaning to fitness – find the right
            professional for any task
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceCategories.map((service, idx) => (
            <div
              key={idx}
              className={`group relative overflow-hidden rounded-xl p-8 bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 hover:border-indigo-500/50 cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/20 ${
                isVisible
                  ? "animate-in fade-in slide-in-from-bottom"
                  : "opacity-0"
              }`}
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              {/* Gradient background on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 -z-10`}
              ></div>

              {/* Content */}
              <div className="text-center">
                <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-white group-hover:text-indigo-300 transition-colors">
                  {service.name}
                </h3>
              </div>

              {/* Border glow effect */}
              <div
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  boxShadow: `inset 0 0 20px rgba(99, 102, 241, 0.1)`,
                }}
              ></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
