import {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  ArrowUpRight,
  Disc3,
  ExternalLink,
  Loader2,
  Pause,
  Play,
  Search,
  X,
} from 'lucide-react';
import {DISCOGRAPHY, FEATURED_EP, type TrackItem} from '../data/artistData';

type FilterType = 'All' | 'Single' | 'Collaboration' | 'EP Track';

export default function Music() {
  const [filter, setFilter] = useState<FilterType>('All');
  const [activeTrackId, setActiveTrackId] = useState<string | null>(null);
  const [isIframeLoading, setIsIframeLoading] = useState(false);

  const playerRef = useRef<HTMLDivElement | null>(null);

  const activeTrack = DISCOGRAPHY.find((t) => t.id === activeTrackId) || null;

  useEffect(() => {
    if (activeTrack?.spotifyTrackId) {
      setIsIframeLoading(true);
    } else {
      setIsIframeLoading(false);
    }
  }, [activeTrack?.id, activeTrack?.spotifyTrackId]);

  const handleSelectTrack = (track: TrackItem, shouldScroll = false) => {
    if (activeTrackId === track.id) {
      setActiveTrackId(null);
      return;
    }

    setActiveTrackId(track.id);

    if (shouldScroll) {
      requestAnimationFrame(() => {
        playerRef.current?.scrollIntoView({behavior: 'smooth', block: 'nearest'});
      });
    }
  };

  const handlePlayEpLeadTrack = () => {
    const leadTrack =
      DISCOGRAPHY.find((t) => t.id === FEATURED_EP.leadTrackId) || DISCOGRAPHY[0];
    if (!leadTrack) return;
    setFilter('All');
    setActiveTrackId(leadTrack.id);
    requestAnimationFrame(() => {
      playerRef.current?.scrollIntoView({behavior: 'smooth', block: 'center'});
    });
  };

  const filteredTracks =
    filter === 'All' ? DISCOGRAPHY : DISCOGRAPHY.filter((t) => t.type === filter);

  return (
    <section
      id="music"
      className="relative py-24 md:py-32 bg-[#090909] border-t border-[#30251D]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(48,37,29,0.24),transparent_58%)]"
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
              02. DISCOGRAPHY &amp; EP
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-normal text-[#F2EEE7] tracking-tight text-balance">
              Selected Works &amp; Releases
            </h2>
          </div>
          <p className="text-xs text-[#B8AFA4] max-w-sm leading-relaxed">
            Select any track to stream directly via Spotify’s embedded player, or open verified
            official releases on Spotify and YouTube.
          </p>
        </motion.div>

        {/* Featured Debut EP Spotlight: Letters to My Ex */}
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-80px'}}
          transition={{duration: 0.8, ease: [0.16, 1, 0.3, 1]}}
          className="mt-12 bg-gradient-to-br from-[#171411] via-[#171411] to-[#30251D]/35 border border-[#30251D] p-7 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          {/* Authentic Uploaded Cover Artwork for Letters to My Ex */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-full max-w-[320px] aspect-square bg-[#090909] border border-[#A9825C]/30 overflow-hidden group">
              <img
                src={FEATURED_EP.coverUrl}
                alt="Iqlipse Nova — Letters to My Ex Debut EP cover artwork"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center scale-[1.06] transition-transform duration-700 group-hover:scale-[1.09]"
              />
            </div>
          </div>

          {/* EP Details */}
          <div className="lg:col-span-8 flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#D8C5A9] tracking-[0.14em] uppercase">
              <span>{FEATURED_EP.format}</span>
              <span aria-hidden="true" className="text-[#A9825C]">·</span>
              <span className="font-mono text-[#A9825C] tabular-nums">{FEATURED_EP.year}</span>
            </div>

            <h3 className="font-serif text-3xl md:text-5xl text-[#F2EEE7] font-normal">
              {FEATURED_EP.title}
            </h3>

            <p className="text-sm md:text-base text-[#B8AFA4] leading-relaxed max-w-2xl">
              {FEATURED_EP.description}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={handlePlayEpLeadTrack}
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#A9825C] text-[#090909] text-xs font-medium tracking-[0.1em] uppercase hover:bg-[#D8C5A9] transition-colors whitespace-nowrap shrink-0"
              >
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>Play “Bairiya”</span>
              </button>
              <a
                href={FEATURED_EP.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#F2EEE7] text-[#090909] text-xs font-medium tracking-[0.1em] uppercase hover:bg-[#D8C5A9] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Artist on Spotify</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={FEATURED_EP.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-[#A9825C]/40 text-[#F2EEE7] text-xs tracking-[0.1em] uppercase hover:border-[#D8C5A9] hover:text-[#D8C5A9] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Watch on YouTube</span>
                <ArrowUpRight className="w-4 h-4 text-[#A9825C]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Active Spotify Embedded Player Panel */}
        <div ref={playerRef} className="scroll-mt-24">
          <AnimatePresence mode="wait">
            {activeTrack && (
              <motion.div
                key={activeTrack.id}
                initial={{opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -8}}
                transition={{duration: 0.3, ease: [0.16, 1, 0.3, 1]}}
                className="mt-10 bg-gradient-to-br from-[#171411] via-[#171411] to-[#30251D]/45 border border-[#A9825C]/45 p-5 sm:p-6 md:p-8"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-5 border-b border-[#30251D]">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-14 h-14 shrink-0 bg-[#090909] border border-[#A9825C]/35 overflow-hidden flex items-center justify-center">
                      {activeTrack.coverUrl ? (
                        <img
                          src={activeTrack.coverUrl}
                          alt={`${activeTrack.title} cover artwork`}
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-cover ${
                            activeTrack.coverPosition || 'object-center'
                          }`}
                        />
                      ) : (
                        <Disc3 className="w-5 h-5 text-[#A9825C]" aria-hidden="true" />
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-[#A9825C] tracking-[0.14em] uppercase">
                        Now Selected · Track {activeTrack.index}
                      </p>
                      <h3 className="font-serif text-2xl md:text-3xl text-[#F2EEE7] truncate">
                        {activeTrack.title}
                      </h3>
                      <p className="text-xs text-[#D8C5A9] truncate">
                        {activeTrack.artistDisplay}
                        <span aria-hidden="true" className="mx-1.5 text-[#A9825C]">·</span>
                        <span className="text-[#B8AFA4]">
                          {activeTrack.releaseMonth || activeTrack.year}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <a
                      href={activeTrack.spotifyTrackId ? activeTrack.spotifyUrl : activeTrack.spotifySearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#A9825C] hover:bg-[#D8C5A9] text-[#090909] text-xs font-medium tracking-[0.06em] transition-colors whitespace-nowrap"
                    >
                      <span>Open in Spotify</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={activeTrack.youtubeSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#30251D] bg-[#090909]/70 text-xs text-[#F2EEE7] hover:border-[#A9825C] hover:text-[#D8C5A9] transition-colors whitespace-nowrap"
                    >
                      <span>YouTube</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#A9825C]" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setActiveTrackId(null)}
                      aria-label="Close music player"
                      className="inline-flex items-center justify-center w-9 h-9 border border-[#30251D] bg-[#090909]/70 text-[#B8AFA4] hover:border-[#A9825C] hover:text-[#F2EEE7] transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {activeTrack.spotifyTrackId ? (
                  <div className="relative w-full min-h-[152px] bg-[#090909] border border-[#30251D] overflow-hidden">
                    {isIframeLoading && (
                      <div className="absolute inset-0 z-10 flex items-center justify-center gap-3 bg-[#171411] text-xs text-[#D8C5A9]">
                        <Loader2 className="w-4 h-4 text-[#A9825C] animate-spin" aria-hidden="true" />
                        <span>Loading official Spotify player for {activeTrack.title}…</span>
                      </div>
                    )}
                    <iframe
                      title={`Spotify player for ${activeTrack.title} by ${activeTrack.artistDisplay}`}
                      src={`https://open.spotify.com/embed/track/${activeTrack.spotifyTrackId}?utm_source=generator&theme=0`}
                      width="100%"
                      height="152"
                      frameBorder="0"
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="lazy"
                      onLoad={() => setIsIframeLoading(false)}
                      className="block w-full"
                    />
                  </div>
                ) : (
                  <div className="p-6 bg-[#090909] border border-[#30251D] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-sm text-[#F2EEE7]">
                        Direct Spotify embed is unavailable for this track.
                      </p>
                      <p className="text-xs text-[#B8AFA4] mt-1">
                        Search directly on Spotify or listen via Iqlipse Nova’s official YouTube channel.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <a
                        href={activeTrack.spotifySearchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#A9825C] text-[#090909] text-xs font-medium hover:bg-[#D8C5A9] transition-colors whitespace-nowrap"
                      >
                        <Search className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Search on Spotify</span>
                      </a>
                      <a
                        href={activeTrack.youtubeSearchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#30251D] text-xs text-[#F2EEE7] hover:border-[#A9825C] transition-colors whitespace-nowrap"
                      >
                        <span>Watch on YouTube</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#A9825C]" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Filter Bar */}
        <div className="mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#30251D]">
          <div
            role="tablist"
            aria-label="Filter releases by category"
            className="inline-flex flex-wrap items-center gap-1 bg-[#171411] p-1 border border-[#30251D] self-start"
          >
            {(['All', 'Single', 'Collaboration', 'EP Track'] as FilterType[]).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab)}
                  className={`px-4 py-2 text-xs tracking-[0.06em] transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#A9825C] text-[#090909] font-medium'
                      : 'text-[#B8AFA4] hover:text-[#F2EEE7]'
                  }`}
                >
                  {tab === 'All' ? 'All Releases' : `${tab}s`}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[#B8AFA4]">
            Click any play button to load the Spotify player
          </p>
        </div>

        {/* Editorial Tracklist Rows */}
        <div className="divide-y divide-[#30251D]">
          {filteredTracks.map((track, idx) => {
            const isSelected = activeTrackId === track.id;
            return (
              <motion.article
                key={track.id}
                initial={{opacity: 0, y: 14}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-40px'}}
                transition={{duration: 0.5, delay: Math.min(idx * 0.05, 0.25)}}
                className={`py-7 px-3 -mx-3 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center group transition-colors ${
                  isSelected ? 'bg-[#171411]/75' : 'hover:bg-[#171411]/35'
                }`}
              >
                {/* Cover / Play Control & Title */}
                <div className="lg:col-span-5 flex items-center gap-5">
                  <button
                    type="button"
                    onClick={() => handleSelectTrack(track, true)}
                    aria-label={
                      isSelected
                        ? `Close Spotify player for ${track.title}`
                        : `Play ${track.title} on Spotify player`
                    }
                    aria-pressed={isSelected}
                    className={`relative w-16 h-16 shrink-0 border overflow-hidden flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8C5A9] ${
                      isSelected
                        ? 'bg-[#A9825C] border-[#D8C5A9] text-[#090909]'
                        : 'bg-[#171411] border-[#30251D] text-[#F2EEE7] hover:border-[#A9825C] hover:text-[#D8C5A9]'
                    }`}
                  >
                    {track.coverUrl && (
                      <>
                        <img
                          src={track.coverUrl}
                          alt={`${track.title} official cover artwork`}
                          referrerPolicy="no-referrer"
                          className={`absolute inset-0 w-full h-full object-cover ${
                            track.coverPosition || 'object-center'
                          }`}
                        />
                        <span
                          aria-hidden="true"
                          className={`absolute inset-0 transition-colors ${
                            isSelected
                              ? 'bg-[#A9825C]/75'
                              : 'bg-[#090909]/45 group-hover:bg-[#090909]/60'
                          }`}
                        />
                      </>
                    )}
                    <span className="relative z-10 flex items-center justify-center">
                      {isSelected ? (
                        <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
                      ) : (
                        <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#B8AFA4] mb-1">
                      <span className="font-mono text-[#A9825C] tabular-nums">{track.index}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {track.releaseMonth || track.year}
                      </span>
                      {track.collaborators && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{track.collaborators}</span>
                        </>
                      )}
                    </div>
                    <h3
                      className={`font-serif text-2xl md:text-3xl transition-colors ${
                        isSelected
                          ? 'text-[#D8C5A9]'
                          : 'text-[#F2EEE7] group-hover:text-[#D8C5A9]'
                      }`}
                    >
                      {track.title}
                    </h3>
                  </div>
                </div>

                {/* Editorial Note & Mood */}
                <div className="lg:col-span-4 space-y-1">
                  <p className="text-xs text-[#A9825C] tracking-[0.06em]">{track.mood}</p>
                  <p className="text-sm text-[#B8AFA4] leading-relaxed">{track.description}</p>
                </div>

                {/* Official Streaming Links */}
                <div className="lg:col-span-3 flex flex-wrap lg:justify-end items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleSelectTrack(track, true)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 border text-xs transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#A9825C] border-[#A9825C] text-[#090909] font-medium'
                        : 'bg-[#171411] border-[#A9825C]/40 text-[#D8C5A9] hover:border-[#D8C5A9] hover:text-[#F2EEE7]'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        <span>Playing</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        <span>Play</span>
                      </>
                    )}
                  </button>

                  <a
                    href={track.spotifyTrackId ? track.spotifyUrl : track.spotifySearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#171411] border border-[#30251D] text-xs text-[#F2EEE7] hover:border-[#A9825C] hover:text-[#D8C5A9] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Spotify</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#A9825C]" aria-hidden="true" />
                  </a>

                  <a
                    href={track.youtubeSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#171411] border border-[#30251D] text-xs text-[#B8AFA4] hover:border-[#A9825C] hover:text-[#F2EEE7] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>YouTube</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#A9825C]" aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
