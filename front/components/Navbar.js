'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [marqueeOpen, setMarqueeOpen] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Publications', href: '/publications' },
    { name: 'Members & Supervisor', href: '/members' },
    { name: 'Admin Portal', href: '/admin/dashboard' },
  ];

  const isLightNavbar = isHome && !scrolled;

  // Single unified navigation link component
  const NavLink = ({ name, href, isMobile = false }) => {
    const isActive = pathname === href;
    const baseClasses = isMobile
      ? 'block px-4 py-3 rounded-xl text-base font-semibold transition-all duration-200'
      : 'px-4 py-2 rounded-xl text-sm font-semibold tracking-wide transition-all duration-200';

    const colorClasses = isActive
      ? isLightNavbar && !isMobile
        ? 'text-white bg-white/20 font-bold'
        : 'text-indigo-600 bg-indigo-50/80 font-bold'
      : isLightNavbar && !isMobile
        ? 'text-slate-205 text-slate-250 text-slate-200 hover:text-white hover:bg-white/10'
        : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/40';

    return (
      <Link
        href={href}
        onClick={() => isMobile && setIsOpen(false)}
        className={`${baseClasses} ${colorClasses}`}
      >
        {name}
      </Link>
    );
  };

  return (
    <header>
      {
        marqueeOpen && (
          <div className="bg-amber-50 text-amber-900 text-sm py-1 px-6 text-center w-full">
            <div className="overflow-hidden">
              <Link href={"https://docs.google.com/forms/"} target="_blank" className=" cursor-pointer animate-marquee whitespace-nowrap flex">
                <span>ANNOUNCEMENT: </span>
                <span>&nbsp;Call for Papers: International Conference on Artificial Intelligence 2026 &nbsp;</span>
                <span>&nbsp;Call for Papers: International Conference on Artificial Intelligence 2026 &nbsp;</span>
              </Link>
            </div>
            {/* <button
              onClick={() => setMarqueeOpen(false)}
              className="absolute  top-2 right-4 text-amber-900 hover:text-amber-600"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button> */}
          </div>
        )
      }
      <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? 'bg-white/80 backdrop-blur-md shadow-md border-b border-slate-200/50 py-3 text-slate-900'
          : isLightNavbar
            ? 'bg-transparent py-5 text-white'
            : 'bg-white/95 backdrop-blur-sm border-b border-slate-200/80 py-4 text-slate-900'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-violet-600 rounded-xl flex items-center justify-center text-white font-extrabold text-lg shadow-md group-hover:scale-105 group-hover:shadow-indigo-500/20 transition-all duration-300">
                Ci
              </div>
              <div className="flex flex-col">
                <span
                  className={`text-sm font-semibold tracking-wide transition-colors duration-300 ${isLightNavbar ? 'text-white/90' : 'text-slate-700'
                    }`}
                >
                  Computational Intelligence Lab
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-1">
              {navLinks.map((link) => (
                <NavLink key={link.name} name={link.name} href={link.href} />
              ))}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className={`inline-flex items-center justify-center p-2 rounded-xl focus:outline-none transition-colors ${isLightNavbar
                  ? 'text-slate-200 hover:text-white hover:bg-white/10'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {!isOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-screen opacity-100 visible' : 'max-h-0 opacity-0 invisible overflow-hidden'
          }`}
        id="mobile-menu"
      >
        <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-b border-slate-200 shadow-xl">
          {navLinks.map((link) => (
            <NavLink key={link.name} name={link.name} href={link.href} isMobile={true} />
          ))}
        </div>
      </div>
    </nav>
    </header>
  );
}
