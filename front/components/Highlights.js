import React from 'react';

const Highlights = ({ highlights, getImageUrl }) => {
  return (
    <section className="bg-slate-50 border-y border-slate-200/50 py-24 relative overflow-hidden">
      {/* Light gradient highlight to backdrop */}
      <div className="absolute right-0 top-0 w-80 h-80 bg-indigo-50/30 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold uppercase tracking-wider">
            News & Updates
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Lab Highlights
          </h2>
          <p className="text-slate-650 text-lg">
            Stay updated with the latest accomplishments, breakthroughs, and events from our lab.
          </p>
        </div>

        {highlights.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl shadow-sm border border-slate-200/60 max-w-lg mx-auto p-8">
            <div className="w-16 h-16 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mx-auto mb-5 shadow-inner">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 4a2 2 0 00-2-2v3m2 3V9m0 0l-3-3m3 3h-3" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-800 tracking-tight">No highlights posted yet</h3>
            <p className="text-slate-500 text-sm mt-2 max-w-sm mx-auto leading-relaxed">
              We&apos;re currently working on exciting updates. Check back later for fresh updates from CiLab.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {highlights.map((item) => {
              const img = getImageUrl(item.image_url);
              return (
                <article
                  key={item.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200/65 flex flex-col hover:shadow-lg hover:border-slate-350 hover:-translate-y-1.5 transition-all duration-300 group"
                >
                  {img ? (
                    <div className="aspect-video relative overflow-hidden bg-slate-100 border-b border-slate-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                      />
                    </div>
                  ) : (
                    <div className="aspect-video bg-gradient-to-br from-indigo-50/40 to-violet-50/40 border-b border-slate-100 flex items-center justify-center text-indigo-400">
                      <svg className="w-12 h-12 stroke-current opacity-70" fill="none" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  )}
                  <div className="p-6 sm:p-7 flex-grow flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      {item.date && (
                        <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold uppercase tracking-wider">
                          <svg className="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <time>
                            {new Date(item.date).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </time>
                        </div>
                      )}
                      <h3 className="text-xl font-bold text-slate-900 tracking-tight leading-snug group-hover:text-indigo-600 transition-colors duration-200">
                        {item.title}
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Highlights;