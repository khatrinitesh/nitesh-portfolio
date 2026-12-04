import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PORTFOLIO_DATA } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

export function Navbar() {
  const [activeSection, setActiveSection] = useState('about');
  const [menuOpen, setMenuOpen] = useState(false);
  const navOffset = 80;

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + navOffset + 120;
      if (window.scrollY < 260) {
        setActiveSection('about');
        return;
      }
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top =
        el.getBoundingClientRect().top + window.pageYOffset - navOffset;
      window.scrollTo({ top, behavior: 'smooth' });
      setActiveSection(id);
      setMenuOpen(false);
    }
  };

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = PORTFOLIO_DATA.resumeUrl;
    link.download = PORTFOLIO_DATA.resumeFilename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setMenuOpen(false);
  };

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#090b18]/92">
      <div className="relative z-50 mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-3.5">
        {/* Zone 1: Brand Wordmark & Emblem */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMenuOpen(false);
          }}
          className="flex shrink-0 items-center gap-3 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300"
        >
          <ResilientImage
            src={PORTFOLIO_DATA.logoImage}
            alt={PORTFOLIO_DATA.name}
            loading="eager"
            className="h-10 w-10 rounded-full object-contain"
            fallbackText="NK"
          />
          <span className="font-poppins text-base font-bold tracking-tight text-white whitespace-nowrap shrink-0">
            {PORTFOLIO_DATA.name}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`relative cursor-pointer py-1 font-poppins text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300 ${
                  isActive
                    ? 'text-violet-300'
                    : 'text-slate-200 hover:text-violet-200'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="active-nav-indicator"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute -bottom-1.5 left-0 h-0.5 w-full rounded-full bg-violet-400"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action & Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={handleDownloadResume}
            className="hidden cursor-pointer items-center gap-2 rounded-full bg-violet-400 px-4 py-2 font-poppins text-xs font-semibold text-[#100d20] whitespace-nowrap shrink-0 shadow-md shadow-violet-500/20 transition-colors duration-150 hover:bg-violet-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 md:inline-flex"
          >
            <Download size={14} aria-hidden="true" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={
              menuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={menuOpen}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-[#141628] text-violet-300 transition-colors hover:border-violet-300/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 md:hidden"
          >
            {menuOpen ? (
              <X size={21} aria-hidden="true" />
            ) : (
              <Menu size={21} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-x-0 bottom-0 top-[69px] z-40 cursor-default bg-[#050610]/80 md:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="absolute left-0 right-0 top-full z-50 border-t border-white/10 bg-[#101225] px-6 pb-7 pt-3 shadow-2xl shadow-black/40 md:hidden"
            >
              <div className="mx-auto flex max-w-7xl flex-col">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.04 }}
                    onClick={() => scrollToSection(item.id)}
                    className={`min-h-[44px] border-b border-white/5 py-3.5 text-left font-poppins text-base font-semibold transition-colors ${
                      activeSection === item.id
                        ? 'text-violet-300'
                        : 'text-slate-200 hover:text-violet-200'
                    }`}
                  >
                    {item.label}
                  </motion.button>
                ))}
                <button
                  type="button"
                  onClick={handleDownloadResume}
                  className="mt-4 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-violet-400 px-5 py-3 font-poppins text-sm font-semibold text-[#100d20] transition-colors hover:bg-violet-300"
                >
                  <Download size={16} aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
