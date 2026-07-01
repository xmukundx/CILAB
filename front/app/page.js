import Link from 'next/link';
import Hero from '../components/Hero';
import About from '../components/About';
import Highlights from '../components/Highlights';

export default async function Home() {
  // Parallel fetch with error fallbacks
  const [aboutRes, highlightsRes, supervisorRes] = await Promise.all([
    fetch('http://localhost:5000/api/about', { cache: 'no-store' }).catch(() => null),
    fetch('http://localhost:5000/api/highlights', { cache: 'no-store' }).catch(() => null),
    fetch('http://localhost:5000/api/supervisor', { cache: 'no-store' }).catch(() => null),
  ]);

  const aboutData = aboutRes ? await aboutRes.json().catch(() => ({})) : {};
  const highlights = highlightsRes ? await highlightsRes.json().catch(() => []) : [];
  const supervisor = supervisorRes ? await supervisorRes.json().catch(() => ({})) : {};

  const getImageUrl = (url) => {
    if (!url) return null;
    return url.startsWith('http') ? url : `http://localhost:5000${url}`;
  };

  return (
    <div className="space-y-28">
      {/* Hero Section */}
      <Hero />
      {/* About Section */}
      <About aboutData={aboutData} />
      {/* Highlights Section */}
      <Highlights highlights={highlights} getImageUrl={getImageUrl} />
      {/* Director Spotlight Section */}
      {supervisor.name && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-slate-200/60 p-8 sm:p-12 shadow-sm relative overflow-hidden group">
            {/* Ambient background decoration */}
            <div className="absolute right-0 top-0 w-80 h-80 bg-indigo-50/40 rounded-full blur-3xl -z-10 transition-transform duration-500 group-hover:scale-105" />
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Director Image Grid */}
              <div className="md:col-span-4 lg:col-span-3 flex justify-center">
                {supervisor.image_url ? (
                  <div className="w-52 h-52 rounded-2xl overflow-hidden shadow-md bg-slate-100 p-1 bg-gradient-to-tr from-indigo-550 from-indigo-500 via-purple-400 to-pink-400">
                    <div className="w-full h-full rounded-[14px] overflow-hidden bg-white">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={getImageUrl(supervisor.image_url)}
                        alt={supervisor.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="w-52 h-52 rounded-2xl bg-indigo-50 text-indigo-400 flex items-center justify-center shadow-inner border border-indigo-100/50">
                    <svg className="w-18 h-18 stroke-current opacity-80" fill="none" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                )}
              </div>
              {/* Director Bio Grid */}
              <div className="md:col-span-8 lg:col-span-9 space-y-6">
                <div className="space-y-2">
                  <div className="text-indigo-600 font-bold text-xs uppercase tracking-wider">
                    Lab Director
                  </div>
                  <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                    {supervisor.name}
                  </h2>
                </div>
                <p className="text-slate-600 text-lg leading-relaxed line-clamp-4">
                  {supervisor.bio}
                </p>
                <div className="flex flex-wrap gap-4 items-center border-t border-slate-100 pt-5">
                  <Link
                    href="/members"
                    className="text-indigo-600 font-semibold hover:text-indigo-500 transition-colors flex items-center gap-1.5 group/link"
                  >
                    View Full Profile
                    <svg className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                  {supervisor.contact_email && (
                    <span className="text-slate-300 hidden sm:inline">|</span>
                  )}
                  {supervisor.contact_email && (
                    <a
                      href={`mailto:${supervisor.contact_email}`}
                      className="text-slate-500 hover:text-slate-900 transition-colors text-sm flex items-center gap-1.5"
                    >
                      <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      {supervisor.contact_email}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}