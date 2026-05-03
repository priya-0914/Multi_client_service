import React from "react";
import { useNavigate } from "react-router-dom";

function CTASection() {
  const navigate = useNavigate();

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background gradient blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/30 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/30 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center animate-in fade-in zoom-in duration-700">
        {/* Headline */}
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Ready to Get{" "}
          <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
            Started?
          </span>
        </h2>

        {/* Subtext */}
        <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
          Join thousands of satisfied customers and providers. Get your first
          service booked in minutes or start earning as a provider today.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate("/register?role=user")}
            className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-2xl hover:shadow-indigo-500/50 transition-all transform hover:scale-105"
          >
            Get Started as User
          </button>
          <button
            onClick={() => navigate("/register?role=merchant")}
            className="px-8 py-4 border-2 border-indigo-500/50 text-white rounded-lg font-semibold hover:bg-indigo-500/10 transition-all"
          >
            Join as Provider
          </button>
        </div>

        {/* Trust badges */}
        <div className="mt-12 flex flex-col sm:flex-row gap-8 justify-center text-gray-400 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-2xl">✓</span>
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">🔒</span>
            <span>100% secure & private</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">⚡</span>
            <span>Instant activation</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTASection;
