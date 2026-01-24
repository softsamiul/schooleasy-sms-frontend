import React from "react";
import logo from "../../assets/polladanga-mabtab-logo.webp";
import { NavLink } from "react-router-dom";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 flex items-center justify-center p-6">
      {/* decorative blobs */}
      <div className="absolute -z-10 pointer-events-none">
        <div className="absolute -left-40 -top-20 w-72 h-72 bg-indigo-200/30 rounded-full blur-3xl animate-blob" />
        <div className="absolute right-0 bottom-0 w-64 h-64 bg-pink-200/30 rounded-full blur-3xl animate-blob animation-delay-2000" />
      </div>

      <section
        className="relative max-w-3xl w-full bg-white/70 backdrop-blur-sm border border-white/60 rounded-2xl shadow-2xl p-8 sm:p-12 text-center"
        aria-labelledby="home-heading"
      >
        <div className="inline-flex items-center justify-center mb-6">
          <span className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-tr from-indigo-600 to-pink-500 text-white rounded-full shadow-lg mr-3">
            <img
              src={logo}
              alt="Polladanga Maktab Logo"
              className="rounded-full"
            />
          </span>
          <span className="text-sm font-medium text-indigo-700 uppercase tracking-wide">
            Polladanga Maktab <sup className="text-[8px]">(Beta)</sup>
          </span>
        </div>

        <h1
          id="home-heading"
          className="text-3xl sm:text-5xl font-extrabold leading-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-500"
        >
          This is the Homepage — Under Development
        </h1>

        <p className="mt-6 text-gray-700 text-sm sm:text-base max-w-2xl mx-auto">
          We're building something awesome. Expect fast performance, clean UI,
          and powerful features soon. In the meantime, feel free to explore
          other sections or check back later for updates.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-3 items-center justify-center">
          <button
            className="px-6 py-2 rounded-md bg-indigo-600 text-white font-medium shadow hover:scale-[1.02] transition-transform disabled:opacity-60"
            disabled
            aria-disabled="true"
          >
            Coming Soon
          </button>
          <NavLink
            to="/login"
            className="x-6 py-2 px-4 rounded-md bg-indigo-600 text-white font-medium shadow hover:scale-[1.02] transition-transform"
          >
            Login
          </NavLink>
          <a
            href="#"
            className="text-indigo-600 hover:underline text-sm"
            onClick={(e) => e.preventDefault()}
          >
            Learn about the roadmap →
          </a>
        </div>

        <ul className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <li className="bg-white/80 border border-white/60 rounded-lg p-4 shadow-sm">
            <h4 className="font-semibold text-sm text-indigo-700">Design</h4>
            <p className="text-xs text-gray-600 mt-1">
              Polished UI & responsive layouts
            </p>
          </li>
          <li className="bg-white/80 border border-white/60 rounded-lg p-4 shadow-sm">
            <h4 className="font-semibold text-sm text-indigo-700">
              Performance
            </h4>
            <p className="text-xs text-gray-600 mt-1">
              Optimized for speed & accessibility
            </p>
          </li>
          <li className="bg-white/80 border border-white/60 rounded-lg p-4 shadow-sm">
            <h4 className="font-semibold text-sm text-indigo-700">
              Integrations
            </h4>
            <p className="text-xs text-gray-600 mt-1">
              Auth, APIs, and third-party tools
            </p>
          </li>
        </ul>

        <footer className="mt-6 text-xs text-gray-500">
          © {new Date().getFullYear()} SchoolEasy — Prototype - Made with ❤️ by
          Samiul Islam
        </footer>
      </section>

      {/* small inline styles for animation (Tailwind plugin-free) */}
      <style>{`
                @keyframes blob {
                    0% { transform: translateY(0) scale(1); }
                    33% { transform: translateY(-10px) scale(1.05); }
                    66% { transform: translateY(5px) scale(0.98); }
                    100% { transform: translateY(0) scale(1); }
                }
                .animate-blob { animation: blob 7s infinite; }
                .animation-delay-2000 { animation-delay: 2s; }
            `}</style>
    </main>
  );
}
