import React from 'react';

const About = ({ aboutData }) => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-3xl border border-slate-200/60 p-8 sm:p-12 shadow-sm relative overflow-hidden">
        {/* Glow decoration */}
        <div className="absolute left-0 top-0 w-64 h-64 bg-indigo-50/40 rounded-full blur-3xl -z-10" />
        <div className="absolute right-0 bottom-0 w-64 h-64 bg-violet-50/40 rounded-full blur-3xl -z-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text section */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold uppercase tracking-wider">
              About CiLab
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Research & Lab Vision
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed font-normal">
              {aboutData.content || (
                "Welcome to the Computational Intelligence Lab (CiLab). We focus on AI, Machine Learning, and Data Science research. Our team collaborates with industry leaders and academic institutions globally to deliver impactful, state-of-the-art computational algorithms."
              )}
            </p>
          </div>

          {/* SVG Neural Network Visualization */}
          <div className="lg:col-span-5 flex justify-center select-none">
            <div className="relative w-full max-w-sm aspect-square bg-gradient-to-tr from-indigo-50/50 to-violet-50/50 rounded-2xl p-6 flex items-center justify-center border border-indigo-50/50 shadow-inner">
              <svg className="w-56 h-56 text-indigo-600" viewBox="0 0 160 160" fill="none">
                {/* Connections (Lines) */}
                {/* Input Layer to Hidden Layer */}
                <line x1="30" y1="40" x2="80" y2="30" stroke="rgba(99, 102, 241, 0.35)" strokeWidth="1.5" className="animate-dash-connection" />
                <line x1="30" y1="40" x2="80" y2="80" stroke="rgba(99, 102, 241, 0.15)" strokeWidth="1" />
                <line x1="30" y1="40" x2="80" y2="130" stroke="rgba(99, 102, 241, 0.15)" strokeWidth="1" />

                <line x1="30" y1="80" x2="80" y2="30" stroke="rgba(99, 102, 241, 0.15)" strokeWidth="1" />
                <line x1="30" y1="80" x2="80" y2="80" stroke="rgba(99, 102, 241, 0.35)" strokeWidth="1.5" className="animate-dash-connection" />
                <line x1="30" y1="80" x2="80" y2="130" stroke="rgba(99, 102, 241, 0.15)" strokeWidth="1" />

                <line x1="30" y1="120" x2="80" y2="30" stroke="rgba(99, 102, 241, 0.15)" strokeWidth="1" />
                <line x1="30" y1="120" x2="80" y2="80" stroke="rgba(99, 102, 241, 0.15)" strokeWidth="1" />
                <line x1="30" y1="120" x2="80" y2="130" stroke="rgba(99, 102, 241, 0.35)" strokeWidth="1.5" className="animate-dash-connection" />

                {/* Hidden Layer to Output Layer */}
                <line x1="80" y1="30" x2="130" y2="55" stroke="rgba(139, 92, 246, 0.35)" strokeWidth="1.5" className="animate-dash-connection" />
                <line x1="80" y1="30" x2="130" y2="105" stroke="rgba(139, 92, 246, 0.15)" strokeWidth="1" />

                <line x1="80" y1="80" x2="130" y2="55" stroke="rgba(139, 92, 246, 0.35)" strokeWidth="1.5" className="animate-dash-connection" />
                <line x1="80" y1="80" x2="130" y2="105" stroke="rgba(139, 92, 246, 0.35)" strokeWidth="1.5" className="animate-dash-connection" />

                <line x1="80" y1="130" x2="130" y2="55" stroke="rgba(139, 92, 246, 0.15)" strokeWidth="1" />
                <line x1="80" y1="130" x2="130" y2="105" stroke="rgba(139, 92, 246, 0.35)" strokeWidth="1.5" className="animate-dash-connection" />

                {/* Nodes (Circles) */}
                {/* Input Layer */}
                <circle cx="30" cy="40" r="4.5" fill="#4f46e5" className="animate-pulse" />
                <circle cx="30" cy="80" r="4.5" fill="#4f46e5" className="animate-pulse" />
                <circle cx="30" cy="120" r="4.5" fill="#4f46e5" className="animate-pulse" />

                {/* Hidden Layer */}
                <circle cx="80" cy="30" r="5.5" fill="#8b5cf6" className="animate-pulse-glow" />
                <circle cx="80" cy="80" r="5.5" fill="#8b5cf6" className="animate-pulse-glow" />
                <circle cx="80" cy="130" r="5.5" fill="#8b5cf6" className="animate-pulse-glow" />

                {/* Output Layer */}
                <circle cx="130" cy="55" r="6.5" fill="#ec4899" className="animate-pulse-glow-large" />
                <circle cx="130" cy="105" r="6.5" fill="#ec4899" className="animate-pulse-glow-large" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;