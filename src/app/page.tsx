"use client";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-pink-50 text-gray-800 font-sans">
      {/* Header */}
      <header className="flex justify-between items-center px-10 py-6 bg-white shadow-md sticky top-0 z-50">
        <h1 className="text-3xl font-extrabold tracking-wide text-purple-700">
          BizSphere
        </h1>
        <nav className="flex gap-8 text-lg font-medium">
          <a href="#" className="hover:text-purple-600">Home</a>
          <a href="#" className="hover:text-purple-600">Services</a>
          <a href="#" className="hover:text-purple-600">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 py-20 bg-gradient-to-r from-purple-100 via-white to-pink-100">
        <div className="max-w-xl">
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6 text-gray-900">
            Empower Your <span className="text-purple-700">Business</span>
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            BizSphere helps entrepreneurs and enterprises grow their business
            with innovative digital solutions, strategic consultancy, and
            market-driven approaches.
          </p>
          <button className="px-8 py-3 bg-purple-700 text-white rounded-full font-semibold text-lg shadow-lg hover:bg-purple-600 transition">
            Get Started
          </button>
        </div>

        {/* Image Option */}
        <div className="mt-10 md:mt-0">
          <img
            src="/business-home.jpg"
            alt="Business Growth"
            className="rounded-2xl shadow-lg w-[400px] md:w-[500px]"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="px-10 py-20 text-center">
        <h3 className="text-4xl font-bold text-purple-700 mb-10">Why Choose Us?</h3>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
            <h4 className="text-xl font-semibold mb-4 text-gray-900">📈 Business Growth</h4>
            <p className="text-gray-600">
              We provide strategies that drive measurable business growth.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
            <h4 className="text-xl font-semibold mb-4 text-gray-900">🌍 Global Reach</h4>
            <p className="text-gray-600">
              Expand your business presence across multiple global markets.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
            <h4 className="text-xl font-semibold mb-4 text-gray-900">🤝 Trusted Partners</h4>
            <p className="text-gray-600">
              Partner with us and build long-term sustainable success.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 bg-gray-900 text-gray-400">
        © 2025 BizSphere. All Rights Reserved.
      </footer>
    </main>
  );
}
