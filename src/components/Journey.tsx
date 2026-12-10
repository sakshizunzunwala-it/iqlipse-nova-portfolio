import {motion} from 'motion/react';
import {JOURNEY_MILESTONES} from '../data/artistData';

export default function Journey() {
  return (
    <section
      id="journey"
      className="relative py-24 md:py-32 bg-[#090909] border-t border-[#30251D]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(48,37,29,0.22),transparent_60%)]"
      />
      <div className="relative z-10 max-w-[1320px] mx-auto px-6 md:px-10">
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
              05. CAREER TIMELINE
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-normal text-[#F2EEE7] tracking-tight text-balance">
              Chronicle of an Independent Path
            </h2>
          </div>
          <p className="text-xs text-[#B8AFA4] max-w-sm leading-relaxed">
            Publicly verified chapters from early campus uploads at IIT Delhi to full-time
            independent releases and debut EP storytelling.
          </p>
        </motion.div>

        {/* Vertical Editorial Timeline */}
        <div className="relative mt-16 pl-6 md:pl-0">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute left-0 md:left-1/4 top-0 bottom-0 w-px bg-[#30251D]"
          />

          <div className="space-y-16">
            {JOURNEY_MILESTONES.map((milestone, idx) => (
              <motion.article
                key={`${milestone.year}-${milestone.title}`}
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-60px'}}
                transition={{duration: 0.65, delay: Math.min(idx * 0.05, 0.2)}}
                className="relative grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start"
              >
                {/* Year Marker */}
                <div className="md:col-span-3 md:pr-8 md:text-right">
                  <span className="font-serif text-4xl md:text-5xl text-[#A9825C] tabular-nums leading-none">
                    {milestone.year}
                  </span>
                </div>

                {/* Content + Milestone Image */}
                <div className="md:col-span-9 md:pl-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className={milestone.imageUrl ? 'lg:col-span-8' : 'lg:col-span-12'}>
                    <p className="text-xs text-[#D8C5A9] tracking-[0.06em] mb-2">
                      {milestone.subtitle}
                    </p>
                    <h3 className="font-serif text-2xl md:text-3xl text-[#F2EEE7] mb-3">
                      {milestone.title}
                    </h3>
                    <p className="text-sm md:text-[15px] text-[#B8AFA4] leading-[1.75] max-w-2xl">
                      {milestone.description}
                    </p>
                  </div>

                  {milestone.imageUrl && (
                    <div className="lg:col-span-4 overflow-hidden bg-[#171411] border border-[#30251D] aspect-[4/3]">
                      <img
                        src={milestone.imageUrl}
                        alt={`Iqlipse Nova — ${milestone.year}: ${milestone.title}`}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover transition-transform duration-700 hover:scale-105 ${
                          milestone.imagePosition || 'object-top'
                        }`}
                      />
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
