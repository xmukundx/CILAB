import React from 'react';
import Link from 'next/link';

const Hero = () => {
  return (
    <section className="relative overflow-hidden min-h-[80vh] flex items-center bg-slate-950 text-white sm:py-32 -mt-28">
      {/* Grid pattern layer */}
      <div className="absolute inset-0 bg-grid-pattern opacity-25" />
      {/* Glow layers */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_35%,rgba(99,102,241,0.22),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_60%,rgba(139,92,246,0.18),transparent_50%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/70 to-slate-950" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero text section */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
              Research & Innovation
            </div>
            <h1 className="text-5xl sm:text-6.5xl font-extrabold tracking-tight leading-tight text-white">
              Computational Intelligence Lab <br />
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                (CiLab)
              </span>
            </h1>
            <p className="text-xl text-slate-350 leading-relaxed max-w-2xl">
              Pioneering advanced research in Artificial Intelligence, Machine Learning, Deep Learning, and Data Science. Translating complex theory into practical computational breakthroughs.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/publications"
                className="px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-semibold text-white shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/35 transition-all duration-300 hover:-translate-y-0.5"
              >
                Our Publications
              </Link>
              <Link
                href="/members"
                className="px-6 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 font-semibold text-slate-200 border border-slate-800 hover:border-slate-700 transition-all duration-300 hover:-translate-y-0.5"
              >
                Meet the Team
              </Link>
            </div>
          </div>

          {/* Interactive decorative graphics */}
          <div className="lg:col-span-5 hidden lg:block relative select-none">
            <div className="relative w-full max-w-md mx-auto aspect-square animate-float-dec">
              {/* Glow blur backgrounds */}
              <div className="absolute inset-10 bg-indigo-500/20 rounded-full blur-3xl" />
              <div className="absolute inset-16 bg-violet-500/20 rounded-full blur-2xl" />

              <svg className="w-full h-full relative z-10" viewBox="0 0 200 200" fill="none">
                {/* Outer concentric rings */}
                <circle cx="100" cy="100" r="85" stroke="rgba(99,102,241,0.12)" strokeWidth="1" />
                <circle cx="100" cy="100" r="72" stroke="rgba(139,92,246,0.18)" strokeWidth="1" strokeDasharray="6 6" className="animate-spin-slow" style={{ animationDuration: '40s' }} />
                <circle cx="100" cy="100" r="58" stroke="rgba(99,102,241,0.25)" strokeWidth="1" />

                {/* Inner pulsing orb gradient */}
                <circle cx="100" cy="100" r="38" fill="url(#orbGradient)" className="filter drop-shadow-[0_0_20px_rgba(99,102,241,0.4)]" />

                {/* Network connection lines inside orb */}
                <line x1="75" y1="100" x2="125" y2="100" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" />
                <line x1="100" y1="75" x2="100" y2="125" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" />
                <line x1="82" y1="82" x2="118" y2="118" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />

                {/* Central key node */}
                <circle cx="100" cy="100" r="5" fill="#ffffff" className="filter drop-shadow-[0_0_4px_#ffffff]" />

                {/* Node coordinates */}
                <circle cx="75" cy="100" r="4.5" fill="#818cf8" className="animate-pulse" />
                <circle cx="125" cy="100" r="4.5" fill="#818cf8" className="animate-pulse" />
                <circle cx="100" cy="75" r="4.5" fill="#a78bfa" className="animate-pulse" />
                <circle cx="100" cy="125" r="4.5" fill="#a78bfa" className="animate-pulse" />
                
                {/* Outer constellation floating nodes */}
                <circle cx="152" cy="70" r="4" fill="#f472b6" className="animate-pulse-glow" />
                <circle cx="48" cy="130" r="5.5" fill="#818cf8" className="animate-pulse-glow" />
                <circle cx="60" cy="65" r="3" fill="#a78bfa" />
                <circle cx="140" cy="140" r="4" fill="#38bdf8" className="animate-pulse-glow" />

                {/* Connection links to external nodes */}
                <line x1="100" y1="75" x2="152" y2="70" stroke="rgba(139,92,246,0.15)" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="75" y1="100" x2="48" y2="130" stroke="rgba(99,102,241,0.15)" strokeWidth="1" />
                <line x1="125" y1="100" x2="140" y2="140" stroke="rgba(56,189,248,0.15)" strokeWidth="1" />

                <defs>
                  <radialGradient id="orbGradient" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(100 100) rotate(90) scale(38)">
                    <stop offset="0%" stopColor="#818cf8" stopOpacity="0.85" />
                    <stop offset="60%" stopColor="#6366f1" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#312e81" stopOpacity="0.05" />
                  </radialGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;