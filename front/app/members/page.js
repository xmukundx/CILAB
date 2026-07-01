'use client';

import { useState, useEffect } from 'react';

export default function Members() {
  const [supervisor, setSupervisor] = useState(null);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('http://localhost:5000/api/supervisor', { cache: 'no-store' }).then((res) => res.json()).catch(() => null),
      fetch('http://localhost:5000/api/members', { cache: 'no-store' }).then((res) => res.json()).catch(() => []),
    ])
      .then(([superData, membersData]) => {
        if (superData && superData.name) {
          setSupervisor(superData);
        }
        setMembers(Array.isArray(membersData) ? membersData : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error loading team details:', err);
        setLoading(false);
      });
  }, []);

  const getImageUrl = (url) => {
    if (!url) return null;
    return url.startsWith('http') ? url : `http://localhost:5000${url}`;
  };

  // Group members by role
  const phdStudents = members.filter((m) => m.role.toLowerCase().includes('ph.d') || m.role.toLowerCase().includes('phd'));
  const mastersStudents = members.filter((m) => m.role.toLowerCase().includes('master'));
  const alumni = members.filter((m) => m.role.toLowerCase().includes('alumni') || m.role.toLowerCase().includes('graduated'));
  const otherMembers = members.filter(
    (m) =>
      !phdStudents.includes(m) &&
      !mastersStudents.includes(m) &&
      !alumni.includes(m)
  );

  const MemberCard = ({ member }) => {
    // Generate initials for placeholder
    const initials = member.name
      ? member.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
      : 'CI';

    return (
      <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm flex flex-col items-center text-center space-y-4 hover:shadow-md hover:border-slate-300 hover:-translate-y-1.5 transition-all duration-300 group">
        {member.image_url ? (
          <div className="w-24 h-24 rounded-2xl overflow-hidden bg-slate-100 p-0.5 bg-gradient-to-tr from-indigo-200 to-violet-200">
            <div className="w-full h-full rounded-[14px] overflow-hidden bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getImageUrl(member.image_url)}
                alt={member.name}
                className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
              />
            </div>
          </div>
        ) : (
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-indigo-50/50 to-violet-50/50 text-indigo-500 border border-indigo-100 flex items-center justify-center shadow-inner font-extrabold text-xl tracking-wider select-none">
            {initials}
          </div>
        )}
        <div className="space-y-1.5 w-full">
          <h3 className="font-extrabold text-base text-slate-900 tracking-tight leading-snug group-hover:text-indigo-600 transition-colors duration-200">
            {member.name}
          </h3>
          <span className="inline-block px-2.5 py-0.5 rounded-lg bg-indigo-50 text-indigo-700 text-xxs font-bold uppercase tracking-wider">
            {member.role}
          </span>
        </div>
        {member.bio && (
          <p className="text-slate-500 text-xs leading-relaxed line-clamp-3 pt-1 border-t border-slate-50 w-full">
            {member.bio}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 pt-8">
      {/* Page Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold uppercase tracking-wider">
          Our Team
        </div>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
          Supervisor & Members
        </h1>
        <p className="text-slate-600 text-lg leading-relaxed">
          Meet our director, research assistants, graduate students, and lab alumni who push the boundary of computational intelligence.
        </p>
      </div>

      {loading ? (
        // Loading states
        <div className="space-y-16 animate-pulse">
          <div className="bg-white rounded-3xl p-10 border border-slate-200/50 space-y-6">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="w-48 h-48 bg-slate-200 rounded-2xl" />
              <div className="space-y-4 flex-grow">
                <div className="h-8 bg-slate-200 rounded-lg w-1/3" />
                <div className="h-4 bg-slate-200 rounded-lg w-full" />
                <div className="h-4 bg-slate-200 rounded-lg w-3/4" />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="bg-white p-6 rounded-3xl border border-slate-200/50 flex flex-col items-center space-y-4">
                <div className="w-24 h-24 bg-slate-200 rounded-2xl" />
                <div className="h-5 bg-slate-200 rounded-lg w-1/2" />
                <div className="h-4 bg-slate-100 rounded-lg w-2/3" />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          {/* Supervisor Spotlight */}
          {supervisor ? (
            <section className="space-y-6">
              <h2 className="text-2xl font-bold border-b border-slate-200 pb-3 text-slate-900 tracking-tight">
                Lab Director / Supervisor
              </h2>
              <div className="bg-white rounded-3xl border border-slate-200/60 p-8 sm:p-12 shadow-sm relative overflow-hidden group">
                <div className="absolute right-0 top-0 w-64 h-64 bg-indigo-50/40 rounded-full blur-3xl -z-10 transition-transform duration-500 group-hover:scale-105" />
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                  <div className="md:col-span-4 lg:col-span-3 flex justify-center">
                    {supervisor.image_url ? (
                      <div className="w-52 h-52 rounded-2xl overflow-hidden shadow-md bg-slate-100 p-1 bg-gradient-to-tr from-indigo-500 via-purple-400 to-pink-400">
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
                        <svg className="w-20 h-20 stroke-current opacity-80" fill="none" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="md:col-span-8 lg:col-span-9 space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                        {supervisor.name}
                      </h3>
                      <p className="text-indigo-605 text-indigo-600 font-bold text-sm tracking-wide uppercase">
                        Lab Director & Associate Professor
                      </p>
                    </div>
                    <p className="text-slate-600 text-base leading-relaxed">
                      {supervisor.bio || "Director of the Computational Intelligence Lab."}
                    </p>
                    {supervisor.contact_email && (
                      <div className="pt-4 border-t border-slate-100 flex items-center">
                        <a
                          href={`mailto:${supervisor.contact_email}`}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 font-semibold text-sm transition-all"
                        >
                          <svg className="w-4 h-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                          Email: {supervisor.contact_email}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>
          ) : (
            <div className="p-8 text-center text-slate-500 bg-white rounded-3xl border border-slate-200/50">
              Supervisor profile is not configured yet.
            </div>
          )}

          {/* PhD Students */}
          {phdStudents.length > 0 && (
            <section className="space-y-6">
              <h2 className="text-2xl font-bold border-b border-slate-200 pb-3 text-slate-900 tracking-tight">
                Ph.D. Researchers
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {phdStudents.map((m) => (
                  <MemberCard key={m.id} member={m} />
                ))}
              </div>
            </section>
          )}

          {/* Masters Students */}
          {mastersStudents.length > 0 && (
            <section className="space-y-6">
              <h2 className="text-2xl font-bold border-b border-slate-200 pb-3 text-slate-900 tracking-tight">
                Graduate (Master&apos;s) Students
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {mastersStudents.map((m) => (
                  <MemberCard key={m.id} member={m} />
                ))}
              </div>
            </section>
          )}

          {/* Other Members */}
          {otherMembers.length > 0 && (
            <section className="space-y-6">
              <h2 className="text-2xl font-bold border-b border-slate-200 pb-3 text-slate-900 tracking-tight">
                Researchers & Assistants
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {otherMembers.map((m) => (
                  <MemberCard key={m.id} member={m} />
                ))}
              </div>
            </section>
          )}

          {/* Alumni */}
          {alumni.length > 0 && (
            <section className="space-y-6">
              <h2 className="text-2xl font-bold border-b border-slate-200 pb-3 text-slate-900 tracking-tight">
                Lab Alumni
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {alumni.map((m) => (
                  <MemberCard key={m.id} member={m} />
                ))}
              </div>
            </section>
          )}

          {members.length === 0 && (
            <div className="text-center py-16 bg-white rounded-3xl shadow-sm border border-slate-200/60 max-w-lg mx-auto p-8">
              <div className="w-16 h-16 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mx-auto mb-5 shadow-inner">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-800 tracking-tight">No members posted yet</h3>
              <p className="text-slate-500 text-sm mt-2 leading-relaxed">Check back later for lab member profiles.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
