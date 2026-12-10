import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ChevronLeft, ChevronRight, Maximize2, X} from 'lucide-react';
import {GALLERY_ITEMS} from '../data/artistData';

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedIndex]);

  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section
      id="visuals"
      className="py-24 md:py-32 bg-[#090909] border-t border-[#30251D]"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        {/* Section Header */}
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-80px'}}
          transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#30251D]"
        >
          <div>
            <p className="font-mono text-xs text-[#A9825C] tracking-[0.18em] mb-3">
              03. VISUAL GALLERY
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-normal text-[#F2EEE7] tracking-tight text-balance">
              On Stage, In Light &amp; Motion
            </h2>
          </div>
          <p className="text-xs text-[#B8AFA4] max-w-sm leading-relaxed">
            Authentic live performance photography capturing Iqlipse Nova across stages,
            crowds, and tour lighting. Select any frame to inspect full-screen.
          </p>
        </motion.div>

        {/* Asymmetric 12-Column Editorial Masonry Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:auto-rows-[260px]">
          {GALLERY_ITEMS.map((item, index) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-50px'}}
              transition={{duration: 0.65, delay: index * 0.08, ease: [0.16, 1, 0.3, 1]}}
              className={`group relative text-left overflow-hidden bg-[#171411] border border-[#30251D] hover:border-[#A9825C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8C5A9] ${item.aspectClass}`}
            >
              <img
                src={item.imageUrl}
                alt={item.caption}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                  item.imagePosition || 'object-center'
                }`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#090909]/92 via-[#090909]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity"
              />

              <span className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center bg-[#171411]/85 border border-[#A9825C]/40 text-[#D8C5A9] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
              </span>

              <div className="absolute bottom-5 left-5 right-5">
                <div className="flex items-center gap-2 text-[11px] text-[#D8C5A9] tracking-[0.12em] uppercase mb-1">
                  <span>{item.category}</span>
                  <span aria-hidden="true" className="text-[#A9825C]">·</span>
                  <span>Iqlipse Nova</span>
                </div>
                <h3 className="font-serif text-xl md:text-2xl text-[#F2EEE7]">
                  {item.title}
                </h3>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.25}}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-[#090909]/96 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full flex flex-col gap-5"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-xs text-[#B8AFA4]">
                  <span className="font-mono text-[#A9825C] tabular-nums">
                    0{selectedIndex + 1} / 0{GALLERY_ITEMS.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeItem.category}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close full-screen viewer"
                  className="inline-flex items-center justify-center w-10 h-10 border border-[#30251D] bg-[#171411] text-[#F2EEE7] hover:border-[#A9825C] hover:text-[#D8C5A9] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative bg-[#171411] border border-[#30251D] overflow-hidden max-h-[70vh] flex items-center justify-center">
                <img
                  src={activeItem.imageUrl}
                  alt={activeItem.caption}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] w-auto object-contain"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl text-[#F2EEE7]">{activeItem.title}</h3>
                  <p className="text-sm text-[#B8AFA4] mt-1">{activeItem.caption}</p>
                  <p className="text-[11px] text-[#A9825C] mt-1">{activeItem.attributionNote}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                      )
                    }
                    className="w-10 h-10 border border-[#30251D] bg-[#171411] flex items-center justify-center text-[#F2EEE7] hover:border-[#A9825C] hover:text-[#D8C5A9] transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length)
                    }
                    className="w-10 h-10 border border-[#30251D] bg-[#171411] flex items-center justify-center text-[#F2EEE7] hover:border-[#A9825C] hover:text-[#D8C5A9] transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
