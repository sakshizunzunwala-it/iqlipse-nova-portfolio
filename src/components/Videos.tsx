import {motion} from 'motion/react';
import {ArrowUpRight, Play} from 'lucide-react';
import {MUSIC_VIDEOS, OFFICIAL_LINKS} from '../data/artistData';

export default function Videos() {
  return (
    <section
      id="videos"
      className="py-24 md:py-32 bg-[#090909] border-t border-[#30251D]"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-80px'}}
          transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#30251D]"
        >
          <div>
            <p className="font-mono text-xs text-[#A9825C] tracking-[0.18em] mb-3">
              04. FILM &amp; MOTION
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-normal text-[#F2EEE7] tracking-tight text-balance">
              Music Videos &amp; Visual Narratives
            </h2>
          </div>

          <a
            href={OFFICIAL_LINKS.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs tracking-[0.12em] uppercase text-[#D8C5A9] hover:text-[#F2EEE7] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Visit Official YouTube</span>
            <ArrowUpRight className="w-4 h-4 text-[#A9825C]" aria-hidden="true" />
          </a>
        </motion.div>

        {/* 2x2 Widescreen Cinema Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {MUSIC_VIDEOS.map((video, idx) => (
            <motion.a
              key={video.id}
              href={video.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-60px'}}
              transition={{duration: 0.65, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1]}}
              className="group block bg-[#171411] border border-[#30251D] hover:border-[#A9825C] transition-colors"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-[#090909]">
                <img
                  src={video.thumbnailUrl}
                  alt={video.title}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    video.thumbnailPosition || 'object-center'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#090909]/92 via-[#090909]/25 to-transparent"
                />

                {/* Play Affordance */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-14 h-14 flex items-center justify-center border border-[#D8C5A9]/55 bg-[#090909]/65 backdrop-blur-sm text-[#F2EEE7] group-hover:bg-[#A9825C] group-hover:border-[#A9825C] group-hover:text-[#090909] transition-all duration-200 group-hover:scale-105">
                    <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </div>

                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-[#B8AFA4]">
                  <span className="font-mono text-[#D8C5A9] tabular-nums">
                    REEL {video.index} · {video.year}
                  </span>
                  <span>{video.badgeText}</span>
                </div>
              </div>

              <div className="p-6 md:p-7 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-[#A9825C] mb-1.5">{video.credits}</p>
                  <h3 className="font-serif text-2xl text-[#F2EEE7] group-hover:text-[#D8C5A9] transition-colors">
                    {video.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#B8AFA4] leading-relaxed">{video.summary}</p>
                </div>
                <ArrowUpRight
                  className="w-5 h-5 text-[#A9825C] group-hover:text-[#D8C5A9] shrink-0 mt-1 transition-colors"
                  aria-hidden="true"
                />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
