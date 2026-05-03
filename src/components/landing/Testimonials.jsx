import React from "react";

function Testimonials() {
  const testimonials = [
    {
      name: "Jessica Martinez",
      role: "Business Owner",
      text: "ServiceHub has been a game-changer for our marketing needs. The quality of work and professionalism is outstanding!",
      rating: 5,
      avatar: "👩‍💼",
    },
    {
      name: "David Thompson",
      role: "Startup Founder",
      text: "We found our entire dev team on ServiceHub. The platform made it so easy to discover talent and manage projects.",
      rating: 5,
      avatar: "👨‍💻",
    },
    {
      name: "Lisa Chen",
      role: "Freelancer",
      text: "As a designer, this platform has given me access to amazing projects and clients. Highly recommended!",
      rating: 5,
      avatar: "👩‍🎨",
    },
    {
      name: "Robert Johnson",
      role: "Marketing Manager",
      text: "The booking process is seamless and the providers are top-notch. Our company has saved so much time!",
      rating: 5,
      avatar: "👨‍💼",
    },
  ];

  return (
    <section id="testimonials" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Loved by{" "}
            <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
              Thousands
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            See what our users have to say about ServiceHub
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 rounded-xl p-6 hover:border-indigo-500/50 transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/20 animate-in fade-in slide-in-from-bottom"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400">
                    ⭐
                  </span>
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-300 mb-6 italic">"{testimonial.text}"</p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-700/50">
                <div className="text-3xl">{testimonial.avatar}</div>
                <div>
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
