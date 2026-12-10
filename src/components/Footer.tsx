import {OFFICIAL_LINKS} from '../data/artistData';

const FOOTER_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'About', href: '#about'},
  {label: 'Music', href: '#music'},
  {label: 'Visuals', href: '#visuals'},
  {label: 'Journey', href: '#journey'},
  {label: 'Contact', href: '#contact'},
];

export default function Footer() {
  return (
    <footer className="bg-[#090909] border-t border-[#30251D] py-14 md:py-16">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-[#30251D]">
          <div>
            <a
              href="#home"
              className="font-serif text-2xl tracking-[0.14em] text-[#F2EEE7] hover:text-[#D8C5A9] transition-colors"
            >
              IQLIPSE NOVA
            </a>
            <p className="mt-2 font-serif italic text-base text-[#A9825C]">
              “Stories you feel. Music you remember.”
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6 text-xs text-[#B8AFA4]">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#D8C5A9] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-[#B8AFA4]">
          <p className="max-w-2xl leading-relaxed">
            Unofficial Portfolio Concept — Created as a creative web design demonstration dedicated
            to Indian independent singer-songwriter Iqlipse Nova (Deepanshu Raj). Not commissioned,
            affiliated with, or endorsed by the artist or his representatives.
          </p>

          <div className="flex items-center gap-5 shrink-0">
            <a
              href={OFFICIAL_LINKS.spotify}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D8C5A9] transition-colors whitespace-nowrap"
            >
              Spotify
            </a>
            <span aria-hidden="true" className="text-[#30251D]">·</span>
            <a
              href={OFFICIAL_LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D8C5A9] transition-colors whitespace-nowrap"
            >
              YouTube
            </a>
            <span aria-hidden="true" className="text-[#30251D]">·</span>
            <a
              href={OFFICIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D8C5A9] transition-colors whitespace-nowrap"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
