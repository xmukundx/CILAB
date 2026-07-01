import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 sm:gap-12">
          {/* Lab Info */}
          <div className="md:col-span-6 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-gradient-to-tr from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center text-white font-extrabold text-sm shadow-md">
                Ci
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                CiLab
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              The Computational Intelligence Lab (CiLab) conducts advanced research in Artificial Intelligence, Machine Learning, Deep Learning, and Data Science.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-white font-semibold text-xs tracking-wider uppercase">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="hover:text-indigo-400 transition-colors duration-200 block w-fit">
                  Home / About
                </Link>
              </li>
              <li>
                <Link href="/publications" className="hover:text-indigo-400 transition-colors duration-200 block w-fit">
                  Publications
                </Link>
              </li>
              <li>
                <Link href="/members" className="hover:text-indigo-400 transition-colors duration-200 block w-fit">
                  Members & Supervisor
                </Link>
              </li>
              <li>
                <Link href="/admin/dashboard" className="hover:text-indigo-400 transition-colors duration-200 block w-fit">
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-white font-semibold text-xs tracking-wider uppercase">
              Contact & Location
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <svg className="w-4.5 h-4.5 text-indigo-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:contact@cilab.edu" className="hover:text-indigo-455 hover:text-indigo-400 transition-colors">
                  contact@cilab.edu
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <svg className="w-4.5 h-4.5 text-indigo-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="leading-relaxed">
                  Department of Computer Science, <br className="hidden sm:inline" />
                  CiLab Building
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-900 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>&copy; {currentYear} Computational Intelligence Lab (CiLab). All rights reserved.</p>
          <div className="flex gap-4">
            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-600 font-medium">
              Powered by Next.js
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
