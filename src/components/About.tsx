import {motion} from 'motion/react';
import {UPLOADED_PHOTOS} from '../data/artistData';

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-32 bg-[#090909] border-t border-[#30251D]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(48,37,29,0.22),transparent_60%)]"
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
              01. THE ARTIST
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-normal text-[#F2EEE7] tracking-tight text-balance">
              From IIT Delhi Lecture Halls to Indie Storytelling
            </h2>
          </div>
          <p className="text-xs text-[#B8AFA4] max-w-xs leading-relaxed">
            Deepanshu Raj · Born in Rajgir, Bihar · Based in India’s independent music scene
          </p>
        </motion.div>

        {/* Editorial 2-Column Spread */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Portrait & Archival Note */}
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.8, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden bg-[#171411] border border-[#30251D] aspect-[3/4]">
              <img
                src={UPLOADED_PHOTOS.aboutOpenArms}
                alt="Iqlipse Nova singing on stage with arms outstretched under dramatic spotlight"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[50%_20%] scale-[1.06] transition-transform duration-700 hover:scale-[1.09]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#090909]/90 via-[#090909]/15 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="font-serif italic text-lg text-[#F2EEE7]">
                  “Every song begins as an unedited journal entry.”
                </p>
              </div>
            </div>
            <p className="mt-3 text-xs text-[#B8AFA4]">
              Iqlipse Nova in live performance · Authentic stage portrait
            </p>
          </motion.div>

          {/* Right Editorial Prose */}
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 flex flex-col gap-8"
          >
            <p className="font-serif text-2xl md:text-3xl leading-[1.38] text-[#F2EEE7]">
              Known professionally as <span className="italic text-[#D8C5A9]">Iqlipse Nova</span>,
              Deepanshu Raj represents a generation of self-made Indian independent musicians who
              built an intimate bond with listeners far outside traditional label gatekeeping.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#30251D] text-[15px] leading-[1.75] text-[#B8AFA4]">
              <div className="space-y-4">
                <h3 className="text-xs tracking-[0.14em] uppercase text-[#D8C5A9]">
                  Academic Roots & Turning Point
                </h3>
                <p>
                  Raised in Rajgir, Bihar, Deepanshu excelled early as a district topper in his
                  Class 12 CBSE examinations before securing an All India Rank under 3,000 in
                  JEE-Advanced. He went on to pursue a Dual Degree (B.Tech + M.Tech) in Chemical
                  Engineering at the Indian Institute of Technology (IIT) Delhi.
                </p>
                <p>
                  During his second year at IIT Delhi in September 2018, he began uploading acoustic
                  covers, original compositions, and candid vlogs to YouTube—planting the seeds for
                  what would become his artistic identity.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs tracking-[0.14em] uppercase text-[#D8C5A9]">
                  Creative Identity & Sound
                </h3>
                <p>
                  In 2021, upon finishing his engineering degree, he made the defining decision to
                  decline corporate campus placement offers and pursue music full-time. That leap of
                  conviction became a recurring theme in his songwriting.
                </p>
                <p>
                  Blending indie-pop melodies, acoustic instrumentation, and lo-fi R&amp;B textures,
                  his catalog explores heartbreak, longing, friendship, and the quiet resolve of
                  chasing an unscripted life.
                </p>
              </div>
            </div>

            {/* Verified Editorial Facts Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[#30251D]">
              <div>
                <p className="font-mono text-xs text-[#A9825C] mb-1.5">ORIGINS</p>
                <p className="font-serif text-xl text-[#F2EEE7]">Rajgir, Bihar</p>
                <p className="text-xs text-[#B8AFA4] mt-1">Early roots & schooling</p>
              </div>
              <div>
                <p className="font-mono text-xs text-[#A9825C] mb-1.5">ALMA MATER</p>
                <p className="font-serif text-xl text-[#F2EEE7]">IIT Delhi</p>
                <p className="text-xs text-[#B8AFA4] mt-1">Dual Degree, Chemical Engg.</p>
              </div>
              <div>
                <p className="font-mono text-xs text-[#A9825C] mb-1.5">INDEPENDENT ERA</p>
                <p className="font-serif text-xl text-[#F2EEE7]">2018 — Present</p>
                <p className="text-xs text-[#B8AFA4] mt-1">Full-time artist since 2021</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
