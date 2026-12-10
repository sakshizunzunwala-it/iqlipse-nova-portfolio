import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Menu, X, ArrowUpRight} from 'lucide-react';
import {OFFICIAL_LINKS} from '../data/artistData';

const NAV_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'About', href: '#about'},
  {label: 'Music', href: '#music'},
  {label: 'Visuals', href: '#visuals'},
  {label: 'Journey', href: '#journey'},
  {label: 'Contact', href: '#contact'},
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#090909]/92 backdrop-blur-md border-b border-[#A9825C]/20'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Artist Wordmark */}
          <a
            href="#home"
            className="font-serif text-xl md:text-2xl tracking-[0.14em] text-[#F2EEE7] hover:text-[#D8C5A9] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A9825C]"
          >
            IQLIPSE NOVA
          </a>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-[13px] tracking-[0.06em] text-[#B8AFA4]"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 hover:text-[#F2EEE7] transition-colors duration-200 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:text-[#F2EEE7]"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 w-full h-px bg-[#A9825C] scale-x-0 origin-left transition-transform duration-200 group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={OFFICIAL_LINKS.spotify}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs tracking-[0.08em] text-[#090909] bg-[#A9825C] hover:bg-[#D8C5A9] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8C5A9]"
            >
              <span>Listen</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#F2EEE7] border border-[#A9825C]/30 hover:border-[#D8C5A9] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{opacity: 0, y: -12}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -12}}
            transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
            className="fixed inset-0 z-30 bg-[#090909]/98 backdrop-blur-lg flex flex-col justify-between px-6 pt-24 pb-10 lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{opacity: 0, x: -12}}
                  animate={{opacity: 1, x: 0}}
                  transition={{delay: 0.04 * idx, duration: 0.25}}
                  className="py-3 border-b border-[#30251D] font-serif text-3xl text-[#F2EEE7] hover:text-[#D8C5A9] transition-colors flex items-baseline justify-between"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#A9825C] tabular-nums">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="pt-8 border-t border-[#30251D] flex flex-col gap-4">
              <a
                href={OFFICIAL_LINKS.spotify}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 bg-[#A9825C] hover:bg-[#D8C5A9] text-[#090909] text-sm font-medium tracking-[0.06em] transition-colors"
              >
                <span>Listen on Spotify</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <p className="text-xs text-[#B8AFA4] text-center">
                Unofficial Artist Portfolio Concept · Iqlipse Nova
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
