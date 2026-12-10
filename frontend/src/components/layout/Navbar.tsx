import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, MessageSquare, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { SITE_CONFIG } from '@/lib/siteConfig';

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Platform', path: '/' },
    { name: 'Sectors', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Leadership', path: '/team' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F6F3EC]/90 dark:bg-[#0A1628]/90 backdrop-blur-xl border-b border-[#0A1628]/10 dark:border-[#F6F3EC]/10 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <div className="bg-white rounded-xl px-2 py-1 border border-[#0A1628]/10 shadow-sm">
            <img
              src="/logo.png.jpeg"
              alt="JahanSaaS Solutions"
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </div>
          <div className="hidden sm:block">
            <span className="text-base font-extrabold tracking-tight text-[#0A1628] dark:text-[#F6F3EC]">
              JahanSaaS
            </span>
            <p className="text-[11px] font-medium text-[#1E6F78] dark:text-[#C8A45D] -mt-0.5">
              Solutions
            </p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => {
            const active = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors relative py-1 ${
                  active
                    ? 'text-[#1E6F78] dark:text-[#C8A45D]'
                    : 'text-[#0A1628]/75 dark:text-[#F6F3EC]/75 hover:text-[#0A1628] dark:hover:text-white'
                }`}
              >
                {link.name}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#C8A45D] rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="p-2.5 rounded-xl border border-[#0A1628]/15 dark:border-[#F6F3EC]/15 bg-white/80 dark:bg-[#102038]/80 text-[#0A1628] dark:text-[#F6F3EC] hover:border-[#C8A45D] transition-colors"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#C8A45D]" />
            ) : (
              <Moon className="w-4 h-4 text-[#0A1628]" />
            )}
          </button>

          <a
            href={SITE_CONFIG.productPortalUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold rounded-xl border border-[#1E6F78]/35 text-[#0A1628] dark:text-[#F6F3EC] hover:border-[#C8A45D] transition-colors"
          >
            <span>Open Live Product</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#1E6F78] dark:text-[#C8A45D]" />
          </a>

          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-xl bg-[#0A1628] text-[#F6F3EC] dark:bg-[#C8A45D] dark:text-[#0A1628] hover:opacity-90 transition-opacity shadow-sm"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Message Our Team</span>
          </Link>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-xl border border-[#0A1628]/15 dark:border-[#F6F3EC]/15"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#C8A45D]" />
            ) : (
              <Moon className="w-4 h-4 text-[#0A1628]" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="p-2 rounded-xl border border-[#0A1628]/15 dark:border-[#F6F3EC]/15"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#F6F3EC] dark:bg-[#0A1628] border-b border-[#0A1628]/15 dark:border-[#F6F3EC]/15 overflow-hidden"
          >
            <div className="px-4 py-5 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="block py-2 text-base font-medium text-[#0A1628] dark:text-[#F6F3EC] hover:text-[#1E6F78] dark:hover:text-[#C8A45D]"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-3 border-t border-[#0A1628]/10 dark:border-[#F6F3EC]/10 flex flex-col gap-2.5">
                <a
                  href={SITE_CONFIG.productPortalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 text-center rounded-xl font-semibold border border-[#1E6F78]/40 text-[#0A1628] dark:text-[#F6F3EC]"
                >
                  Open Live Product
                </a>
                <Link
                  to="/contact"
                  className="w-full py-2.5 text-center rounded-xl font-semibold bg-[#0A1628] text-[#F6F3EC] dark:bg-[#C8A45D] dark:text-[#0A1628]"
                >
                  Message Our Team
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
