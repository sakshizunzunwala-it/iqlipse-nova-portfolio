import {motion} from 'motion/react';
import {ArrowUpRight} from 'lucide-react';
import {SOCIAL_PROFILES} from '../data/artistData';

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-[#090909] border-t border-[#30251D]"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Callout */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs text-[#A9825C] tracking-[0.18em] mb-3">
              07. OFFICIAL CHANNELS
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-normal text-[#F2EEE7] tracking-tight text-balance">
              Listen &amp; Connect
            </h2>
            <p className="mt-6 text-sm md:text-[15px] text-[#B8AFA4] leading-[1.75] max-w-md">
              Explore Iqlipse Nova’s official music catalog, music videos, and updates exclusively
              through his verified public profiles. For official management or booking inquiries,
              please refer to the contact channels listed on his verified Instagram and YouTube
              pages.
            </p>
          </motion.div>

          {/* Right Verified Profiles Directory */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 divide-y divide-[#30251D] border-t border-b border-[#30251D]"
          >
            {SOCIAL_PROFILES.map((profile) => (
              <a
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-6 flex items-center justify-between gap-6 transition-colors"
              >
                <div>
                  <p className="text-[11px] font-mono text-[#A9825C] tracking-[0.14em] uppercase mb-1">
                    {profile.platformType}
                  </p>
                  <h3 className="font-serif text-2xl md:text-3xl text-[#F2EEE7] group-hover:text-[#D8C5A9] transition-colors">
                    {profile.name}
                  </h3>
                  <p className="text-xs md:text-sm text-[#B8AFA4] mt-0.5">{profile.handle}</p>
                </div>

                <span className="w-11 h-11 shrink-0 border border-[#30251D] bg-[#171411] flex items-center justify-center text-[#D8C5A9] group-hover:bg-[#A9825C] group-hover:border-[#A9825C] group-hover:text-[#090909] transition-colors">
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
