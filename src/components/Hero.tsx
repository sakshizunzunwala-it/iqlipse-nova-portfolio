import {motion} from 'motion/react';
import {ArrowDown, Disc3, Play} from 'lucide-react';
import {OFFICIAL_LINKS, UPLOADED_PHOTOS} from '../data/artistData';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full min-h-[100svh] lg:h-screen lg:min-h-[700px] bg-[#090909] overflow-hidden flex flex-col justify-end"
    >
      {/* Full-Viewport Background Photograph */}
      <motion.div
        initial={{opacity: 0, scale: 1.08}}
        animate={{opacity: 1, scale: 1.03}}
        transition={{duration: 1.4, ease: [0.16, 1, 0.3, 1]}}
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <img
          src={UPLOADED_PHOTOS.heroStageAmber}
          alt="Iqlipse Nova performing live on stage in warm amber stage lighting"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[44%_18%] md:object-[52%_18%]"
        />
      </motion.div>

      {/* Subtle Black & Dark Bronze Transparent Gradient Overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/60 via-40% to-[#090909]/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090909]/88 via-[#171411]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_54%_30%,rgba(169,130,92,0.06),rgba(9,9,9,0.74)_100%)]"
      />

      {/* Movie-Poster Foreground Typography & Actions */}
      <div className="relative z-10 max-w-[1320px] w-full mx-auto px-6 md:px-10 pt-28 pb-8 md:pb-11 flex flex-col justify-end">
        <div className="max-w-3xl">
          <motion.p
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="text-xs md:text-[13px] tracking-[0.28em] text-[#D8C5A9] uppercase mb-4 drop-shadow-sm"
          >
            Independent Artist <span aria-hidden="true" className="mx-2 text-[#A9825C]">|</span> India
          </motion.p>

          <motion.h1
            initial={{opacity: 0, y: 22}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1]}}
            className="font-serif font-normal text-[#F2EEE7] tracking-[-0.02em] leading-[0.92] text-[clamp(3.25rem,8.4vw,7.25rem)] text-balance drop-shadow-[0_6px_28px_rgba(9,9,9,0.7)]"
          >
            IQLIPSE <span className="italic font-normal text-[#D8C5A9]">NOVA</span>
          </motion.h1>

          <motion.p
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.85, delay: 0.32, ease: [0.16, 1, 0.3, 1]}}
            className="mt-4 md:mt-5 font-serif italic text-xl sm:text-2xl md:text-3xl text-[#F2EEE7]/90 leading-snug drop-shadow-sm"
          >
            “Stories you feel. Music you remember.”
          </motion.p>

          <motion.p
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.8, delay: 0.42, ease: [0.16, 1, 0.3, 1]}}
            className="mt-3.5 text-sm md:text-[15px] text-[#F2EEE7]/80 max-w-lg leading-relaxed"
          >
            Deepanshu Raj crafts intimate indie-pop, acoustic confessions, and cinematic
            youth narratives from Delhi to listeners worldwide.
          </motion.p>

          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1]}}
            className="mt-7 md:mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#music"
              className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#A9825C] text-[#090909] text-xs md:text-[13px] font-medium tracking-[0.12em] uppercase hover:bg-[#D8C5A9] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8C5A9]"
            >
              <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span>Explore Music</span>
            </a>

            <a
              href={OFFICIAL_LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#171411]/70 backdrop-blur-sm border border-[#A9825C]/45 text-[#F2EEE7] text-xs md:text-[13px] tracking-[0.12em] uppercase hover:border-[#D8C5A9] hover:text-[#D8C5A9] transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              <Disc3 className="w-4 h-4 text-[#A9825C]" aria-hidden="true" />
              <span>Official Channel</span>
            </a>
          </motion.div>
        </div>

        {/* Bottom Poster Scroll Cue & Concept Attribution */}
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          transition={{duration: 0.9, delay: 0.65}}
          className="mt-8 md:mt-10 pt-5 border-t border-[#A9825C]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
        >
          <a
            href="#about"
            className="inline-flex items-center gap-3 text-xs tracking-[0.18em] uppercase text-[#D8C5A9]/90 hover:text-[#F2EEE7] transition-colors group"
          >
            <motion.span
              animate={{y: [0, 4, 0]}}
              transition={{duration: 2.2, repeat: Infinity, ease: 'easeInOut'}}
              className="inline-flex items-center justify-center w-7 h-7 border border-[#A9825C]/40 bg-[#171411]/60 group-hover:border-[#D8C5A9] transition-colors"
            >
              <ArrowDown className="w-3.5 h-3.5 text-[#A9825C] group-hover:text-[#D8C5A9]" aria-hidden="true" />
            </motion.span>
            <span>Scroll to explore the story</span>
          </a>

          <p className="text-xs text-[#B8AFA4]">
            Unofficial Portfolio Concept · Design Demonstration
          </p>
        </motion.div>
      </div>
    </section>
  );
}
