import React from 'react';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-[#1a1a2e] to-[#3a0ca3]/80">
      {/* Navbar will overlay this section */}
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-32 text-center">
        <h1 className="font-sato text-5xl font-bold leading-tight tracking-tight text-white md:text-6xl">
          Create a Custom AI Chatbot for <br />
          <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Your Website in Minutes
          </span>
        </h1>

        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-200">
          Azyra scans your website, files and help center to automatically handle 70% of
          customer queries, and automate customer engagement, support, sales, and more.
        </p>

        <button className="mt-8 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-8 py-3 text-sm font-semibold text-white shadow-lg hover:opacity-90 transition">
          Get Started for Free
        </button>
      </div>
    </section>
  );
};

export default HeroSection;