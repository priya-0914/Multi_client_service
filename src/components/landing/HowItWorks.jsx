import React from "react";

function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Search Service",
      description:
        "Browse through hundreds of services and find exactly what you need",
      icon: "🔍",
    },
    {
      number: "02",
      title: "Book Instantly",
      description:
        "Select your preferred provider and book immediately with secure payment",
      icon: "✅",
    },
    {
      number: "03",
      title: "Get Work Done",
      description:
        "Track progress in real-time and rate your provider when completed",
      icon: "🎉",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How It{" "}
            <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
              Works
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Get your service done in three simple steps
          </p>
        </div>

        {/* Steps Container */}
        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connection line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-transparent -translate-y-1/2"></div>

          {steps.map((step, idx) => (
            <div
              key={idx}
              className="relative animate-in fade-in slide-in-from-bottom duration-500"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              {/* Card */}
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 rounded-xl p-8 hover:border-indigo-500/50 transition-all duration-300 h-full">
                {/* Step number */}
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 text-2xl font-bold text-white mb-4">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="text-5xl mb-4">{step.icon}</div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-3">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
