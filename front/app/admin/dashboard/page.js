'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const router = useRouter();
  const [token, setToken] = useState(null);
  const [activeTab, setActiveTab] = useState('about');
  const [loading, setLoading] = useState(true);

  // Core Data States
  const [aboutText, setAboutText] = useState('');
  const [highlights, setHighlights] = useState([]);
  const [publications, setPublications] = useState([]);
  const [members, setMembers] = useState([]);
  const [supervisor, setSupervisor] = useState({ name: '', bio: '', contact_email: '', image_url: '' });

  // Modal and Form States
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null); // holds item being edited
  const [formLoading, setFormLoading] = useState(false);

  // Form Fields
  const [pubForm, setPubForm] = useState({ title: '', authors: '', year: new Date().getFullYear(), link: '' });
  const [highlightForm, setHighlightForm] = useState({ title: '', description: '', date: '', image_file: null, image_url: '' });
  const [memberForm, setMemberForm] = useState({ name: '', role: 'Ph.D. Researcher', bio: '', image_file: null, image_url: '' });
  const [superForm, setSuperForm] = useState({ name: '', bio: '', contact_email: '', image_file: null, image_url: '' });

  // Token & Auth Check
  useEffect(() => {
    
    async function checkAuth() {
      try {
        const res = await fetch('http://localhost:5000/api/auth/verify', {
          method: 'GET',
          credentials: 'include',
        });
        if (!res.ok) {
          router.push('/admin/login');
          return;
        }
        setToken(true);
        loadAllData();
      } catch (err) {
        console.error('Authentication verification failed:', err);
        router.push('/admin/login');
      }
    }
    // should we use setInterval to keep checking the token?
    checkAuth();
  }, []);

  const handleLogout = async () => {
    try {
      await fetch('http://localhost:5000/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      });
    } catch (err) {
      console.error('Failed to log out from server:', err);
    }
    setToken(null);
    router.push('/admin/login');
  };

  // API Request Helper
  const apiCall = async (url, options = {}) => {
    const headers = {
      ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
      ...options.headers,
    };

    const response = await fetch(url, { credentials: 'include', ...options, headers });

    if (response.status === 403) {
      alert('Session expired. Please log in again.');
      handleLogout();
      throw new Error('Unauthorized');
    }

    return response;
  };

  const loadAllData = async () => {
    setLoading(true);
    try {
      const [aboutRes, highlightsRes, publicationsRes, membersRes, supervisorRes] = await Promise.all([
        fetch('http://localhost:5000/api/about').then(r => r.json()).catch(() => ({})),
        fetch('http://localhost:5000/api/highlights').then(r => r.json()).catch(() => []),
        fetch('http://localhost:5000/api/publications').then(r => r.json()).catch(() => []),
        fetch('http://localhost:5000/api/members').then(r => r.json()).catch(() => []),
        fetch('http://localhost:5000/api/supervisor').then(r => r.json()).catch(() => ({})),
      ]);

      setAboutText(aboutRes.content || '');
      setHighlights(Array.isArray(highlightsRes) ? highlightsRes : []);
      setPublications(Array.isArray(publicationsRes) ? publicationsRes : []);
      setMembers(Array.isArray(membersRes) ? membersRes : []);
      setSupervisor(supervisorRes.name ? supervisorRes : { name: '', bio: '', contact_email: '', image_url: '' });

      // Initialize Supervisor Form
      setSuperForm({
        name: supervisorRes.name || '',
        bio: supervisorRes.bio || '',
        contact_email: supervisorRes.contact_email || '',
        image_url: supervisorRes.image_url || ''
      });
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  const getImageUrl = (url) => {
    if (!url) return null;
    return url.startsWith('http') ? url : `http://localhost:5000${url}`;
  };

  // Image Upload Helper
  const uploadImage = async (file) => {
    if (!file) return null;
    const formData = new FormData();
    formData.append('image', file);

    const res = await apiCall('http://localhost:5000/api/upload', {
      method: 'POST',
      body: formData
    });

    if (res.ok) {
      const data = await res.json();
      return data.imageUrl;
    }
    throw new Error('Image upload failed');
  };

  // About CRUD
  const handleUpdateAbout = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      const res = await apiCall('http://localhost:5000/api/about', {
        method: 'PUT',
        body: JSON.stringify({ content: aboutText })
      });
      if (res.ok) {
        alert('About section updated successfully!');
      } else {
        alert('Failed to update.');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setFormLoading(false);
    }
  };

  // Supervisor CRUD
  const handleUpdateSupervisor = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      let finalImgUrl = superForm.image_url;
      if (superForm.image_file) {
        finalImgUrl = await uploadImage(superForm.image_file);
      }

      const res = await apiCall('http://localhost:5000/api/supervisor', {
        method: 'PUT',
        body: JSON.stringify({
          name: superForm.name,
          bio: superForm.bio,
          contact_email: superForm.contact_email,
          image_url: finalImgUrl
        })
      });

      if (res.ok) {
        alert('Supervisor details updated successfully!');
        loadAllData(token);
      } else {
        alert('Failed to update supervisor details.');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setFormLoading(false);
    }
  };

  // Publications Submit (Create/Update)
  const handlePubSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      const url = editItem
        ? `http://localhost:5000/api/publications/${editItem.id}`
        : 'http://localhost:5000/api/publications';
      const method = editItem ? 'PUT' : 'POST';

      const res = await apiCall(url, {
        method,
        body: JSON.stringify(pubForm)
      });

      if (res.ok) {
        setModalOpen(false);
        setEditItem(null);
        setPubForm({ title: '', authors: '', year: new Date().getFullYear(), link: '' });
        loadAllData(token);
      } else {
        alert('Failed to save publication.');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setFormLoading(false);
    }
  };

  // Highlights Submit (Create/Update)
  const handleHighlightSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      let finalImgUrl = highlightForm.image_url;
      if (highlightForm.image_file) {
        finalImgUrl = await uploadImage(highlightForm.image_file);
      }

      const url = editItem
        ? `http://localhost:5000/api/highlights/${editItem.id}`
        : 'http://localhost:5000/api/highlights';
      const method = editItem ? 'PUT' : 'POST';

      const res = await apiCall(url, {
        method,
        body: JSON.stringify({
          title: highlightForm.title,
          description: highlightForm.description,
          date: highlightForm.date,
          image_url: finalImgUrl
        })
      });

      if (res.ok) {
        setModalOpen(false);
        setEditItem(null);
        setHighlightForm({ title: '', description: '', date: '', image_file: null, image_url: '' });
        loadAllData(token);
      } else {
        alert('Failed to save highlight.');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setFormLoading(false);
    }
  };

  // Members Submit (Create/Update)
  const handleMemberSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      let finalImgUrl = memberForm.image_url;
      if (memberForm.image_file) {
        finalImgUrl = await uploadImage(memberForm.image_file);
      }

      const url = editItem
        ? `http://localhost:5000/api/members/${editItem.id}`
        : 'http://localhost:5000/api/members';
      const method = editItem ? 'PUT' : 'POST';

      const res = await apiCall(url, {
        method,
        body: JSON.stringify({
          name: memberForm.name,
          role: memberForm.role,
          bio: memberForm.bio,
          image_url: finalImgUrl
        })
      });

      if (res.ok) {
        setModalOpen(false);
        setEditItem(null);
        setMemberForm({ name: '', role: 'Ph.D. Researcher', bio: '', image_file: null, image_url: '' });
        loadAllData(token);
      } else {
        alert('Failed to save member.');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setFormLoading(false);
    }
  };

  // Delete Action Helper
  const handleDelete = async (endpoint, id) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    try {
      const res = await apiCall(`http://localhost:5000/api/${endpoint}/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        loadAllData(token);
      } else {
        alert('Failed to delete item.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Open Modal for Create or Edit
  const openModal = (type, item = null) => {
    setEditItem(item);
    if (type === 'publications') {
      setPubForm(item ? { title: item.title, authors: item.authors, year: item.year, link: item.link || '' } : { title: '', authors: '', year: new Date().getFullYear(), link: '' });
    } else if (type === 'highlights') {
      setHighlightForm(item ? { title: item.title, description: item.description, date: item.date ? item.date.substring(0, 10) : '', image_file: null, image_url: item.image_url || '' } : { title: '', description: '', date: '', image_file: null, image_url: '' });
    } else if (type === 'members') {
      setMemberForm(item ? { name: member.name, role: item.role, bio: item.bio || '', image_file: null, image_url: item.image_url || '' } : { name: '', role: 'Ph.D. Researcher', bio: '', image_file: null, image_url: '' });
      if (item) {
        setMemberForm({ name: item.name, role: item.role, bio: item.bio || '', image_file: null, image_url: item.image_url || '' });
      }
    }
    setModalOpen(true);
  };

  if (!token) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
      {/* Top Banner Dashboard */}
      <div className="bg-gradient-to-tr from-indigo-900 via-indigo-950 to-slate-950 rounded-3xl p-6 sm:p-10 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-lg mb-10 border border-slate-800">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Admin Portal</h1>
          <p className="text-slate-400 text-sm mt-1">Manage content, update publications, news, and lab team members.</p>
        </div>
        <button
          onClick={handleLogout}
          className="px-5 py-2.5 bg-slate-800 border border-slate-700 hover:bg-rose-900/40 hover:border-rose-900/60 rounded-xl text-sm font-semibold tracking-wide flex items-center gap-2 cursor-pointer transition-all duration-300"
        >
          <svg className="w-4 h-4 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Log Out
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Navigation Sidebar */}
        <aside className="lg:col-span-3 bg-white border border-slate-200/60 rounded-3xl p-4 shadow-sm space-y-1.5">
          <p className="text-slate-400 text-xxs uppercase tracking-widest font-bold px-3 py-2">Sections</p>
          {[
            { id: 'about', label: 'About Section' },
            { id: 'highlights', label: 'News & Highlights' },
            { id: 'publications', label: 'Publications' },
            { id: 'members', label: 'Lab Members' },
            { id: 'supervisor', label: 'Supervisor Details' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-bold tracking-wide transition-all ${activeTab === tab.id
                ? 'bg-indigo-50 text-indigo-700'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
            >
              {tab.label}
            </button>
          ))}
        </aside>

        {/* Dashboard Work Area */}
        <main className="lg:col-span-9 bg-white border border-slate-200/60 rounded-3xl p-6 sm:p-8 shadow-sm">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
              <svg className="animate-spin h-8 w-8 text-indigo-600" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <p className="text-slate-500 font-medium text-sm">Fetching configuration content...</p>
            </div>
          ) : (
            <>
              {/* TAB: ABOUT */}
              {activeTab === 'about' && (
                <form onSubmit={handleUpdateAbout} className="space-y-6">
                  <div className="space-y-2">
                    <h2 className="text-xl font-bold text-slate-900 tracking-tight">Edit About Description</h2>
                    <p className="text-slate-500 text-xs">This description appears on the main Home Page. Markdown can be supported or plain text.</p>
                  </div>
                  <textarea
                    rows={8}
                    required
                    value={aboutText}
                    onChange={(e) => setAboutText(e.target.value)}
                    placeholder="Welcome to CiLab. We focus on AI and Machine Learning research..."
                    className="w-full p-4 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm leading-relaxed"
                  />
                  <button
                    type="submit"
                    disabled={formLoading}
                    className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white hover:cursor-pointer font-semibold text-sm shadow-md transition-all flex items-center gap-2"
                  >
                    {formLoading && (
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                    )}
                    Save Updates
                  </button>
                </form>
              )}

              {/* TAB: SUPERVISOR */}
              {activeTab === 'supervisor' && (
                <form onSubmit={handleUpdateSupervisor} className="space-y-6">
                  <div className="space-y-1">
                    <h2 className="text-xl font-bold text-slate-900 tracking-tight">Supervisor Profile</h2>
                    <p className="text-slate-500 text-xs">Configure the lab director&apos;s credentials, bio, and portrait.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Full Name</label>
                      <input
                        type="text"
                        required
                        value={superForm.name}
                        onChange={(e) => setSuperForm({ ...superForm, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white text-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Contact Email</label>
                      <input
                        type="email"
                        required
                        value={superForm.contact_email}
                        onChange={(e) => setSuperForm({ ...superForm, contact_email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white text-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Profile Photo</label>
                    <div className="flex items-center gap-4">
                      {superForm.image_url && (
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={getImageUrl(superForm.image_url)}
                            alt="preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setSuperForm({ ...superForm, image_file: e.target.files[0] })}
                        className="text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Biography</label>
                    <textarea
                      rows={6}
                      required
                      value={superForm.bio}
                      onChange={(e) => setSuperForm({ ...superForm, bio: e.target.value })}
                      className="w-full p-4 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white text-sm leading-relaxed"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formLoading}
                    className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-semibold text-white text-sm shadow-md transition-all flex items-center gap-2"
                  >
                    {formLoading && (
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                    )}
                    Update Profile
                  </button>
                </form>
              )}

              {/* TAB: HIGHLIGHTS */}
              {activeTab === 'highlights' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900 tracking-tight">Lab Highlights & News</h2>
                      <p className="text-slate-500 text-xs">Display news cards on the landing page.</p>
                    </div>
                    <button
                      onClick={() => openModal('highlights')}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" />
                      </svg>
                      Add Highlight
                    </button>
                  </div>

                  <div className="divide-y divide-slate-100 overflow-hidden border border-slate-200/60 rounded-2xl bg-slate-50/20">
                    {highlights.length === 0 ? (
                      <div className="p-8 text-center text-slate-400 text-sm">No highlights added yet.</div>
                    ) : (
                      highlights.map((h) => (
                        <div key={h.id} className="p-4 sm:p-5 flex items-center justify-between gap-4 bg-white hover:bg-slate-50/50 transition-colors">
                          <div className="flex items-center gap-3.5">
                            {h.image_url && (
                              <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={getImageUrl(h.image_url)}
                                  alt="thumb"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            )}
                            <div>
                              <h3 className="font-bold text-slate-900 text-sm leading-snug">{h.title}</h3>
                              <p className="text-slate-400 text-xxs mt-0.5 font-semibold uppercase tracking-wider">
                                {new Date(h.date).toLocaleDateString('en-US')}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => openModal('highlights', h)}
                              className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                              title="Edit"
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                              </svg>
                            </button>
                            <button
                              onClick={() => handleDelete('highlights', h.id)}
                              className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                              title="Delete"
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* TAB: PUBLICATIONS */}
              {activeTab === 'publications' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900 tracking-tight">Manage Publications</h2>
                      <p className="text-slate-500 text-xs">Add and edit publications in the index list.</p>
                    </div>
                    <button
                      onClick={() => openModal('publications')}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" />
                      </svg>
                      Add Publication
                    </button>
                  </div>

                  <div className="divide-y divide-slate-100 overflow-hidden border border-slate-200/60 rounded-2xl bg-slate-50/20">
                    {publications.length === 0 ? (
                      <div className="p-8 text-center text-slate-400 text-sm">No publications loaded.</div>
                    ) : (
                      publications.map((p) => (
                        <div key={p.id} className="p-4 sm:p-5 flex items-center justify-between gap-4 bg-white hover:bg-slate-50/50 transition-colors">
                          <div>
                            <h3 className="font-bold text-slate-900 text-sm leading-snug">{p.title}</h3>
                            <p className="text-slate-500 text-xs mt-1">
                              {p.authors} ({p.year})
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => openModal('publications', p)}
                              className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                              title="Edit"
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                              </svg>
                            </button>
                            <button
                              onClick={() => handleDelete('publications', p.id)}
                              className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                              title="Delete"
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* TAB: MEMBERS */}
              {activeTab === 'members' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900 tracking-tight">Lab Members Directory</h2>
                      <p className="text-slate-500 text-xs">Add and edit team member profiles.</p>
                    </div>
                    <button
                      onClick={() => openModal('members')}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white hover:cursor-pointer rounded-xl font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" />
                      </svg>
                      Add Member
                    </button>
                  </div>

                  <div className="divide-y divide-slate-100 overflow-hidden border border-slate-200/60 rounded-2xl bg-slate-50/20">
                    {members.length === 0 ? (
                      <div className="p-8 text-center text-slate-400 text-sm">No members added yet.</div>
                    ) : (
                      members.map((m) => (
                        <div key={m.id} className="p-4 sm:p-5 flex items-center justify-between gap-4 bg-white hover:bg-slate-50/50 transition-colors">
                          <div className="flex items-center gap-3">
                            {m.image_url && (
                              <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-100 border shrink-0">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={getImageUrl(m.image_url)}
                                  alt="avatar"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            )}
                            <div>
                              <h3 className="font-bold text-slate-900 text-sm leading-snug">{m.name}</h3>
                              <p className="text-indigo-605 text-indigo-600 text-xxs font-bold uppercase tracking-wider mt-0.5">
                                {m.role}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => openModal('members', m)}
                              className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                              title="Edit"
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                              </svg>
                            </button>
                            <button
                              onClick={() => handleDelete('members', m.id)}
                              className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                              title="Delete"
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* CRUD DIALOG MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="font-extrabold text-slate-900">
                {editItem ? 'Edit Item' : 'Add New Item'}
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-150 transition-all"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Scroll Content */}
            <div className="p-6 overflow-y-auto space-y-6 flex-grow">
              {/* Publication Form */}
              {activeTab === 'publications' && (
                <form onSubmit={handlePubSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Title</label>
                    <input
                      type="text"
                      required
                      value={pubForm.title}
                      onChange={(e) => setPubForm({ ...pubForm, title: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Authors</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe, Jane Smith"
                      value={pubForm.authors}
                      onChange={(e) => setPubForm({ ...pubForm, authors: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Year</label>
                      <input
                        type="number"
                        required
                        value={pubForm.year}
                        onChange={(e) => setPubForm({ ...pubForm, year: parseInt(e.target.value) || new Date().getFullYear() })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">URL / Link</label>
                      <input
                        type="url"
                        placeholder="https://doi.org/..."
                        value={pubForm.link}
                        onChange={(e) => setPubForm({ ...pubForm, link: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={formLoading}
                    className="w-full mt-4 py-3 bg-indigo-600 hover:bg-indigo-500 font-semibold text-white text-sm rounded-xl shadow-md flex items-center justify-center gap-2"
                  >
                    {formLoading && (
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                    )}
                    {editItem ? 'Save Updates' : 'Add Publication'}
                  </button>
                </form>
              )}

              {/* Highlight Form */}
              {activeTab === 'highlights' && (
                <form onSubmit={handleHighlightSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Title</label>
                    <input
                      type="text"
                      required
                      value={highlightForm.title}
                      onChange={(e) => setHighlightForm({ ...highlightForm, title: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Date</label>
                    <input
                      type="date"
                      required
                      value={highlightForm.date}
                      onChange={(e) => setHighlightForm({ ...highlightForm, date: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Image</label>
                    <div className="flex items-center gap-3">
                      {highlightForm.image_url && (
                        <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={getImageUrl(highlightForm.image_url)}
                            alt="preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setHighlightForm({ ...highlightForm, image_file: e.target.files[0] })}
                        className="text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-750 hover:file:bg-indigo-100"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Description</label>
                    <textarea
                      rows={4}
                      required
                      value={highlightForm.description}
                      onChange={(e) => setHighlightForm({ ...highlightForm, description: e.target.value })}
                      className="w-full p-4 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={formLoading}
                    className="w-full mt-4 py-3 bg-indigo-600 hover:bg-indigo-500 font-semibold text-white text-sm rounded-xl shadow-md flex items-center justify-center gap-2"
                  >
                    {formLoading && (
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                    )}
                    {editItem ? 'Save Updates' : 'Add Highlight'}
                  </button>
                </form>
              )}

              {/* Member Form */}
              {activeTab === 'members' && (
                <form onSubmit={handleMemberSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Full Name</label>
                    <input
                      type="text"
                      required
                      value={memberForm.name}
                      onChange={(e) => setMemberForm({ ...memberForm, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Academic Role</label>
                    <select
                      value={memberForm.role}
                      onChange={(e) => setMemberForm({ ...memberForm, role: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-white"
                    >
                      <option value="Ph.D. Researcher">Ph.D. Researcher</option>
                      <option value="Master's Student">Master&apos;s Student</option>
                      <option value="Research Assistant">Research Assistant</option>
                      <option value="Lab Alumni">Lab Alumni</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Profile Photo</label>
                    <div className="flex items-center gap-3">
                      {memberForm.image_url && (
                        <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={getImageUrl(memberForm.image_url)}
                            alt="preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setMemberForm({ ...memberForm, image_file: e.target.files[0] })}
                        className="text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Short Biography</label>
                    <textarea
                      rows={4}
                      value={memberForm.bio}
                      onChange={(e) => setMemberForm({ ...memberForm, bio: e.target.value })}
                      className="w-full p-4 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={formLoading}
                    className="w-full mt-4 py-3 bg-indigo-600 hover:bg-indigo-500 font-semibold text-white text-sm rounded-xl shadow-md flex items-center justify-center gap-2"
                  >
                    {formLoading && (
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                    )}
                    {editItem ? 'Save Updates' : 'Add Member'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
