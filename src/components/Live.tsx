import {motion} from 'motion/react';
import {ArrowUpRight, CalendarOff, MapPin} from 'lucide-react';
import {OFFICIAL_LINKS, VERIFIED_PAST_HIGHLIGHTS} from '../data/artistData';

export default function Live() {
  return (
    <section
      id="live"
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
              06. LIVE &amp; PERFORMANCES
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-normal text-[#F2EEE7] tracking-tight text-balance">
              Stages Across India
            </h2>
          </div>
          <p className="text-xs text-[#B8AFA4] max-w-sm leading-relaxed">
            Past live footprints documented in public listings alongside real-time guidance for
            upcoming tour announcements.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Honest Upcoming Schedule State */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-60px'}}
            transition={{duration: 0.7}}
            className="lg:col-span-6 bg-gradient-to-br from-[#171411] via-[#171411] to-[#30251D]/35 border border-[#30251D] p-8 md:p-10 flex flex-col justify-between gap-8"
          >
            <div>
              <div className="inline-flex items-center gap-2.5 text-xs text-[#A9825C] tracking-[0.12em] uppercase mb-5">
                <CalendarOff className="w-4 h-4" aria-hidden="true" />
                <span>Upcoming Schedule</span>
              </div>

              <h3 className="font-serif text-3xl md:text-4xl text-[#F2EEE7] leading-snug mb-4">
                No upcoming live dates are currently verified.
              </h3>

              <p className="text-sm md:text-[15px] text-[#B8AFA4] leading-relaxed">
                To keep this portfolio strictly factual, unconfirmed show dates are never listed.
                Official concert announcements, ticket links, and festival appearances are shared
                first through Iqlipse Nova’s verified social channels.
              </p>
            </div>

            <div className="pt-6 border-t border-[#30251D] flex flex-wrap items-center gap-4">
              <a
                href={OFFICIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#A9825C] text-[#090909] text-xs font-medium tracking-[0.1em] uppercase hover:bg-[#D8C5A9] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Follow @iqlipse_nova</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={OFFICIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#A9825C]/40 text-[#F2EEE7] text-xs tracking-[0.1em] uppercase hover:border-[#D8C5A9] hover:text-[#D8C5A9] transition-colors whitespace-nowrap shrink-0"
              >
                <span>YouTube Updates</span>
                <ArrowUpRight className="w-4 h-4 text-[#A9825C]" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Verified Past Touring Footprint */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-60px'}}
            transition={{duration: 0.7, delay: 0.1}}
            className="lg:col-span-6 flex flex-col justify-between divide-y divide-[#30251D] border-t border-b border-[#30251D]"
          >
            {VERIFIED_PAST_HIGHLIGHTS.map((highlight) => (
              <div key={highlight.title} className="py-6 first:pt-2 last:pb-2 flex items-start gap-4">
                <MapPin className="w-4 h-4 text-[#A9825C] shrink-0 mt-1.5" aria-hidden="true" />
                <div>
                  <h3 className="font-serif text-2xl text-[#F2EEE7]">{highlight.title}</h3>
                  <p className="text-xs text-[#D8C5A9] mt-1">{highlight.venue}</p>
                  <p className="text-sm text-[#B8AFA4] mt-2 leading-relaxed">{highlight.note}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
