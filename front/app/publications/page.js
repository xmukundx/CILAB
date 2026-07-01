'use client';

import { useState, useEffect } from 'react';

export default function Publications() {
  const [publications, setPublications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState('All');
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/publications', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        setPublications(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching publications:', err);
        setLoading(false);
      });
  }, []);

  // Get unique list of years for filtering
  const years = ['All', ...new Set(publications.map((pub) => pub.year.toString()))].sort((a, b) => b - a);

  // Filter logic
  const filteredPublications = publications.filter((pub) => {
    const matchesSearch =
      pub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pub.authors.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesYear = selectedYear === 'All' || pub.year.toString() === selectedYear;
    return matchesSearch && matchesYear;
  });

  const copyCitation = (pub) => {
    // Format in IEEE style: Authors, "Title," Year. [Link]
    const citation = `${pub.authors}, "${pub.title}," ${pub.year}.${pub.link ? ` Available: ${pub.link}` : ''}`;
    navigator.clipboard.writeText(citation).then(() => {
      setCopiedId(pub.id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
      {/* Page Header */}
      <div className="space-y-4 mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold uppercase tracking-wider">
          Our Research
        </div>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
          Publications
        </h1>
        <p className="text-slate-600 text-lg max-w-3xl leading-relaxed">
          A list of our publications and research articles in Computational Intelligence, Machine Learning, and related fields.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-sm mb-10 flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Search */}
        <div className="relative w-full md:max-w-md">
          <span className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </span>
          <input
            type="text"
            placeholder="Search by title or author..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-505 focus:border-indigo-500 transition-all text-sm font-medium"
          />
        </div>

        {/* Year Filter */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-end">
          <label className="text-sm font-semibold text-slate-650 text-slate-600 shrink-0">Filter by Year:</label>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-semibold text-slate-700 min-w-[130px] cursor-pointer"
          >
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Publications List */}
      {loading ? (
        // Loading Skeleton
        <div className="space-y-6">
          {[1, 2, 3].map((n) => (
            <div key={n} className="bg-white p-8 rounded-3xl border border-slate-200/50 space-y-4 animate-pulse">
              <div className="h-6 bg-slate-200 rounded-lg w-1/4" />
              <div className="h-8 bg-slate-200 rounded-lg w-3/4" />
              <div className="h-5 bg-slate-100 rounded-lg w-1/2" />
              <div className="h-10 bg-slate-100 rounded-lg w-32 pt-2" />
            </div>
          ))}
        </div>
      ) : filteredPublications.length === 0 ? (
        // Empty State
        <div className="text-center py-16 bg-white border border-slate-200/60 rounded-3xl shadow-sm max-w-lg mx-auto p-8">
          <div className="w-16 h-16 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mx-auto mb-5 shadow-inner">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-slate-800 tracking-tight">No publications found</h3>
          <p className="text-slate-500 text-sm mt-2 leading-relaxed">Try adjusting your search terms or year filter.</p>
        </div>
      ) : (
        // Results
        <div className="space-y-6">
          {filteredPublications.map((pub) => (
            <div
              key={pub.id}
              className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-slate-200/60 flex flex-col justify-between hover:shadow-md hover:border-slate-300 transition-all duration-300 relative group overflow-hidden"
            >
              <div className="space-y-4">
                {/* Year Badge */}
                <div className="inline-block px-3 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold">
                  {pub.year}
                </div>

                {/* Title */}
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight leading-snug group-hover:text-indigo-600 transition-colors duration-200">
                  {pub.title}
                </h2>

                {/* Authors */}
                <p className="text-slate-600 text-sm font-medium flex items-center gap-2">
                  <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                  {pub.authors}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="border-t border-slate-100 mt-6 pt-6 flex flex-wrap gap-4 items-center justify-between">
                {pub.link ? (
                  <a
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 hover:text-indigo-500 transition-colors group/link"
                  >
                    Read Publication
                    <svg className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                ) : (
                  <div />
                )}

                <button
                  onClick={() => copyCitation(pub)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold border transition-all duration-200 cursor-pointer ${
                    copiedId === pub.id
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-250 border-emerald-200'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-800'
                  }`}
                >
                  {copiedId === pub.id ? (
                    <>
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                      </svg>
                      Copied!
                    </>
                  ) : (
                    <>
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                      </svg>
                      Copy Citation
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}