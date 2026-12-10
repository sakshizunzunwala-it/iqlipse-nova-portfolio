export interface TrackItem {
  id: string;
  index: string;
  title: string;
  artistDisplay: string;
  year: string;
  releaseMonth?: string;
  type: 'Single' | 'EP Track' | 'Collaboration';
  collaborators?: string;
  mood: string;
  description: string;
  coverUrl?: string;
  coverPosition?: string;
  spotifyTrackId?: string;
  spotifyUrl: string;
  spotifySearchUrl: string;
  youtubeSearchUrl: string;
  appleMusicUrl: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Live Stage' | 'Performance' | 'Concert Moment' | 'Tour Atmosphere';
  caption: string;
  imageUrl: string;
  imagePosition?: string;
  aspectClass: string;
  attributionNote: string;
}

export interface JourneyMilestone {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl?: string;
  imagePosition?: string;
}

export interface VideoItem {
  id: string;
  index: string;
  title: string;
  year: string;
  credits: string;
  summary: string;
  thumbnailUrl: string;
  thumbnailPosition?: string;
  badgeText: string;
  youtubeUrl: string;
}

export interface SocialProfile {
  name: string;
  handle: string;
  platformType: 'Streaming' | 'Social' | 'Video';
  url: string;
}

export const UPLOADED_PHOTOS = {
  heroStageAmber: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_6.27.58_PM_2b9a9d41.jpeg',
  aboutOpenArms: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_6.27.57_PM_ce20f69e.jpeg',
  epLettersToMyEx: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_6.27.56_PM__1__cbd35195.jpeg',
  coverBairiya: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_6.27.56_PM_fb8915c5.jpeg',
  coverTumHoToh: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_6.27.42_PM_9b535f28.jpeg',
  coverKhwab: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_6.27.40_PM_5d3bff41.jpeg',
  liveBlueJacket: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_6.27.29_PM_b6fe9d3b.jpeg',
  liveBackdropWide: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_6.27.32_PM_1e927bf2.jpeg',
  liveConfetti: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_6.27.30_PM_0f62b7b9.jpeg',
  liveYellowLights: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_6.27.55_PM_7ca860f0.jpeg',
  coverSavera: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_6.46.23_PM_744d6763.jpeg',
  coverAakhriSaans: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_6.46.23_PM__1__45a99847.jpeg',
  coverGumshuda: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_6.46.23_PM__2__40f65795.jpeg',
  coverMeraSafar: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_6.46.17_PM_0d8a0a80.jpeg',
};

export const OFFICIAL_LINKS = {
  spotify: 'https://open.spotify.com/artist/5tVEtYVMATyQ6OVOetuZlk',
  youtube: 'https://www.youtube.com/@IqlipseNova',
  instagram: 'https://www.instagram.com/iqlipse_nova/',
  appleMusic: 'https://music.apple.com/us/artist/iqlipse-nova/1423348793',
  jioSaavn: 'https://www.jiosaavn.com/artist/iqlipse-nova-songs/KDMGe3U2mTg_',
};

export const FEATURED_EP = {
  title: 'Letters to My Ex',
  year: '2026',
  format: 'Debut Conceptual EP',
  description:
    'A deeply personal, narrative-driven body of work framed as musical letters exploring longing, closure, and unspoken memories—led by Bairiya and Promises.',
  featuredTrack: 'Bairiya & Promises',
  leadTrackId: 'bairiya',
  coverUrl: UPLOADED_PHOTOS.epLettersToMyEx,
  spotifyUrl: OFFICIAL_LINKS.spotify,
  youtubeUrl: 'https://www.youtube.com/@IqlipseNova/search?query=Letters+to+My+Ex',
};

export const DISCOGRAPHY: TrackItem[] = [
  {
    id: 'bairiya',
    index: '01',
    title: 'Bairiya',
    artistDisplay: 'Iqlipse Nova',
    year: '2026',
    releaseMonth: 'September 2026',
    type: 'EP Track',
    collaborators: 'Letters to My Ex · Lead Track',
    mood: 'Nocturnal · Indie Ballad',
    description:
      'The opening letter from Iqlipse Nova’s debut EP Letters to My Ex, pairing poignant acoustic writing with atmospheric production.',
    coverUrl: UPLOADED_PHOTOS.coverBairiya,
    coverPosition: 'object-[50%_38%]',
    spotifyTrackId: '08ApdKpUuanIrtJ6j8zfEn',
    spotifyUrl: 'https://open.spotify.com/track/08ApdKpUuanIrtJ6j8zfEn',
    spotifySearchUrl: 'https://open.spotify.com/search/Bairiya%20Iqlipse%20Nova',
    youtubeSearchUrl: 'https://www.youtube.com/@IqlipseNova/search?query=Bairiya+Iqlipse+Nova',
    appleMusicUrl: OFFICIAL_LINKS.appleMusic,
  },
  {
    id: 'aakhri-saans',
    index: '02',
    title: 'Aakhri Saans',
    artistDisplay: 'Iqlipse Nova, Aditya A',
    year: '2026',
    releaseMonth: 'July 2026',
    type: 'Collaboration',
    collaborators: 'with Aditya A',
    mood: 'Melancholic · Acoustic Indie',
    description:
      'A reflective collaboration uniting Iqlipse Nova and Aditya A around poignant lyricism and delicate acoustic textures.',
    coverUrl: UPLOADED_PHOTOS.coverAakhriSaans,
    coverPosition: 'object-[50%_24%] scale-[1.06]',
    spotifyTrackId: '1bZXjQGEB9Vvgf3U604H7b',
    spotifyUrl: 'https://open.spotify.com/track/1bZXjQGEB9Vvgf3U604H7b',
    spotifySearchUrl: 'https://open.spotify.com/search/Aakhri%20Saans%20Iqlipse%20Nova',
    youtubeSearchUrl: 'https://www.youtube.com/@IqlipseNova/search?query=Aakhri+Saans',
    appleMusicUrl: OFFICIAL_LINKS.appleMusic,
  },
  {
    id: 'gumshuda',
    index: '03',
    title: 'Gumshuda',
    artistDisplay: 'Iqlipse Nova',
    year: '2026',
    releaseMonth: '2026',
    type: 'Single',
    mood: 'Hindi-Punjabi · Indie Pop',
    description:
      'A rhythmic cross-lingual single blending Hindi and Punjabi storytelling with contemporary indie-pop production.',
    coverUrl: UPLOADED_PHOTOS.coverGumshuda,
    coverPosition: 'object-[50%_38%] scale-[1.08]',
    spotifyTrackId: '6gG0DORD3lrsrnXDLKQIPt',
    spotifyUrl: 'https://open.spotify.com/track/6gG0DORD3lrsrnXDLKQIPt',
    spotifySearchUrl: 'https://open.spotify.com/search/Gumshuda%20Iqlipse%20Nova',
    youtubeSearchUrl: 'https://www.youtube.com/@IqlipseNova/search?query=Gumshuda',
    appleMusicUrl: OFFICIAL_LINKS.appleMusic,
  },
  {
    id: 'promises',
    index: '04',
    title: 'Promises',
    artistDisplay: 'Iqlipse Nova',
    year: '2025',
    releaseMonth: '2025',
    type: 'EP Track',
    collaborators: 'Letters to My Ex',
    mood: 'Intimate · Confessional Ballad',
    description:
      'An emotional centerpiece connected to the Letters to My Ex project, reflecting on vows made and memories carried forward.',
    coverUrl: UPLOADED_PHOTOS.epLettersToMyEx,
    coverPosition: 'object-center scale-[1.06]',
    spotifyTrackId: '1M8sf6fVgEgOY1vuEU0CoR',
    spotifyUrl: 'https://open.spotify.com/track/1M8sf6fVgEgOY1vuEU0CoR',
    spotifySearchUrl: 'https://open.spotify.com/search/Promises%20Iqlipse%20Nova',
    youtubeSearchUrl: 'https://www.youtube.com/@IqlipseNova/search?query=Promises+Iqlipse+Nova',
    appleMusicUrl: OFFICIAL_LINKS.appleMusic,
  },
  {
    id: 'tum-ho-toh',
    index: '05',
    title: 'Tum Ho Toh',
    artistDisplay: 'Iqlipse Nova, Prakriti Kakar',
    year: '2024',
    releaseMonth: 'November 2024',
    type: 'Collaboration',
    collaborators: 'with Prakriti Kakar',
    mood: 'Warm Acoustic · Duet',
    description:
      'A tender romantic duet alongside Prakriti Kakar blending sunlit vocal chemistry with gentle acoustic warmth.',
    coverUrl: UPLOADED_PHOTOS.coverTumHoToh,
    coverPosition: 'object-[50%_28%]',
    spotifyTrackId: '2LUY01YYiSU1LxoyX1ERwQ',
    spotifyUrl: 'https://open.spotify.com/track/2LUY01YYiSU1LxoyX1ERwQ',
    spotifySearchUrl: 'https://open.spotify.com/search/Tum%20Ho%20Toh%20Iqlipse%20Nova',
    youtubeSearchUrl: 'https://www.youtube.com/@IqlipseNova/search?query=Tum+Ho+Toh+Iqlipse+Nova',
    appleMusicUrl: OFFICIAL_LINKS.appleMusic,
  },
  {
    id: 'savera',
    index: '06',
    title: 'Savera',
    artistDisplay: 'Iqlipse Nova, Anubha Bajaj',
    year: '2024',
    releaseMonth: 'June 2024',
    type: 'Collaboration',
    collaborators: 'with Anubha Bajaj',
    mood: 'Soft Acoustic · Duet',
    description:
      'A warm, dawn-lit acoustic duet paired with Anubha Bajaj, balancing gentle vocal harmonies with understated guitar.',
    coverUrl: UPLOADED_PHOTOS.coverSavera,
    coverPosition: 'object-[50%_28%] scale-[1.06]',
    spotifyTrackId: '4XA2TXEycTQL3xhPV7L2kt',
    spotifyUrl: 'https://open.spotify.com/track/4XA2TXEycTQL3xhPV7L2kt',
    spotifySearchUrl: 'https://open.spotify.com/search/Savera%20Iqlipse%20Nova',
    youtubeSearchUrl: 'https://www.youtube.com/@IqlipseNova/search?query=Savera+Iqlipse+Nova',
    appleMusicUrl: OFFICIAL_LINKS.appleMusic,
  },
  {
    id: 'dil-besabar',
    index: '07',
    title: 'Dil Besabar',
    artistDisplay: 'Iqlipse Nova, Adeetiiya',
    year: '2024',
    releaseMonth: 'February 2024',
    type: 'Collaboration',
    collaborators: 'with Adeetiiya',
    mood: 'Indie Pop · Romantic',
    description:
      'Written and produced alongside Adeetiiya, capturing restless anticipation through clean indie-pop hooks and storytelling.',
    spotifyTrackId: '5Mlk1gsJU9Qq4eqhfyQbrg',
    spotifyUrl: 'https://open.spotify.com/track/5Mlk1gsJU9Qq4eqhfyQbrg',
    spotifySearchUrl: 'https://open.spotify.com/search/Dil%20Besabar%20Iqlipse%20Nova',
    youtubeSearchUrl: 'https://www.youtube.com/@IqlipseNova/search?query=Dil+Besabar+Iqlipse+Nova',
    appleMusicUrl: OFFICIAL_LINKS.appleMusic,
  },
  {
    id: 'khwab',
    index: '08',
    title: 'Khwab',
    artistDisplay: 'Iqlipse Nova, Aditya A',
    year: '2023',
    releaseMonth: 'March 2023',
    type: 'Collaboration',
    collaborators: 'with Aditya A',
    mood: 'Dreamy · Indie Acoustic',
    description:
      'A defining 2023 collaboration with Aditya A that became a signature staple in Iqlipse Nova’s live and digital repertoire.',
    coverUrl: UPLOADED_PHOTOS.coverKhwab,
    coverPosition: 'object-[50%_22%]',
    spotifyTrackId: '59alvnjzlbX6LaHhXGDZYv',
    spotifyUrl: 'https://open.spotify.com/track/59alvnjzlbX6LaHhXGDZYv',
    spotifySearchUrl: 'https://open.spotify.com/search/Khwab%20Iqlipse%20Nova',
    youtubeSearchUrl: 'https://www.youtube.com/@IqlipseNova/search?query=Khwab+Iqlipse+Nova',
    appleMusicUrl: OFFICIAL_LINKS.appleMusic,
  },
  {
    id: 'mera-safar',
    index: '09',
    title: 'Mera Safar',
    artistDisplay: 'Iqlipse Nova',
    year: '2022',
    releaseMonth: '2022',
    type: 'Single',
    mood: 'Youth Anthem · Storytelling',
    description:
      'An intimate anthem of personal journeys and self-discovery that established Iqlipse Nova as a distinct independent voice.',
    coverUrl: UPLOADED_PHOTOS.coverMeraSafar,
    coverPosition: 'object-[50%_38%] scale-[1.08]',
    spotifyTrackId: '2AB7fsbG0eZJjDGile69CQ',
    spotifyUrl: 'https://open.spotify.com/track/2AB7fsbG0eZJjDGile69CQ',
    spotifySearchUrl: 'https://open.spotify.com/search/Mera%20Safar%20Iqlipse%20Nova',
    youtubeSearchUrl: 'https://www.youtube.com/@IqlipseNova/search?query=Mera+Safar+Iqlipse+Nova',
    appleMusicUrl: OFFICIAL_LINKS.appleMusic,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-blue-stage',
    title: 'Electric Indigo',
    category: 'Live Stage',
    caption: 'Iqlipse Nova mid-verse bathed in deep cobalt stage haze and spotlight glow.',
    imageUrl: UPLOADED_PHOTOS.liveBlueJacket,
    imagePosition: 'object-[50%_18%]',
    aspectClass: 'md:col-span-5 md:row-span-2 aspect-[3/4] md:aspect-auto md:h-full',
    attributionNote: 'Authentic live stage photograph of Iqlipse Nova.',
  },
  {
    id: 'gal-live-band',
    title: 'Iqlipse Nova Live',
    category: 'Performance',
    caption: 'Full-band arena backdrop glowing behind Iqlipse Nova during a live concert set.',
    imageUrl: UPLOADED_PHOTOS.liveBackdropWide,
    imagePosition: 'object-[50%_54%]',
    aspectClass: 'md:col-span-7 aspect-[16/9]',
    attributionNote: 'Authentic live concert stage photograph.',
  },
  {
    id: 'gal-confetti',
    title: 'Encore Under Confetti',
    category: 'Concert Moment',
    caption: 'Sharing a luminous chorus with the crowd beneath cascading stage confetti.',
    imageUrl: UPLOADED_PHOTOS.liveConfetti,
    imagePosition: 'object-[50%_68%]',
    aspectClass: 'md:col-span-3 aspect-[3/4]',
    attributionNote: 'Authentic live concert photograph.',
  },
  {
    id: 'gal-yellow-lights',
    title: 'Golden Rig & Encore',
    category: 'Tour Atmosphere',
    caption: 'Warm golden light trusses framing an open-air performance with his touring band.',
    imageUrl: UPLOADED_PHOTOS.liveYellowLights,
    imagePosition: 'object-[50%_72%]',
    aspectClass: 'md:col-span-4 aspect-[4/3] md:aspect-auto md:h-full',
    attributionNote: 'Authentic live performance photograph.',
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    year: '2018',
    title: 'IIT Delhi & First Uploads',
    subtitle: 'September 2018 · Chemical Engineering Dual Degree',
    description:
      'While pursuing his B.Tech + M.Tech Dual Degree at IIT Delhi, Deepanshu Raj began sharing music covers, original sketches, and vlogs on YouTube during his second year.',
  },
  {
    year: '2021',
    title: 'Leaving Corporate Placements Behind',
    subtitle: 'Graduation · Full-Time Creative Leap',
    description:
      'Upon completing his academic path at IIT Delhi, he declined campus placement offers to commit wholeheartedly to independent songwriting and digital storytelling.',
    imageUrl: UPLOADED_PHOTOS.aboutOpenArms,
    imagePosition: 'object-[50%_20%] scale-[1.06]',
  },
  {
    year: '2022',
    title: 'Mera Safar',
    subtitle: 'Breakout Original Single',
    description:
      'Released his signature youth-oriented track Mera Safar, articulating the uncertainty, hope, and resilience of charting an unconventional life path.',
  },
  {
    year: '2023',
    title: 'Khwab with Aditya A',
    subtitle: 'March 2023 · Indie Collaboration',
    description:
      'Joined forces with Aditya A on Khwab, deepening his sonic signature in warm acoustic indie-pop and widening his reach across global streaming platforms.',
    imageUrl: UPLOADED_PHOTOS.coverKhwab,
    imagePosition: 'object-[50%_22%]',
  },
  {
    year: '2024',
    title: 'Dil Besabar, Savera & Tum Ho Toh',
    subtitle: '2024 · Collaborative Singles',
    description:
      'Released Dil Besabar with Adeetiiya in February, Savera with Anubha Bajaj in June, and Tum Ho Toh with Prakriti Kakar in November.',
    imageUrl: UPLOADED_PHOTOS.coverTumHoToh,
    imagePosition: 'object-[50%_28%]',
  },
  {
    year: '2025',
    title: 'Promises & Nationwide Live Stages',
    subtitle: '2025 · Touring & New Chapters',
    description:
      'Shared Promises while performing across cultural festivals, college campuses, and ticketed live showcases across major Indian cities.',
    imageUrl: UPLOADED_PHOTOS.liveConfetti,
    imagePosition: 'object-[50%_72%]',
  },
  {
    year: '2026',
    title: 'Bairiya, Gumshuda, Aakhri Saans & Letters to My Ex',
    subtitle: '2026 · Debut Conceptual EP Era',
    description:
      'Expanded his catalog with Hindi-Punjabi single Gumshuda, Aakhri Saans with Aditya A, and his debut conceptual EP Letters to My Ex led by Bairiya.',
    imageUrl: UPLOADED_PHOTOS.epLettersToMyEx,
    imagePosition: 'object-center scale-[1.05]',
  },
];

export const MUSIC_VIDEOS: VideoItem[] = [
  {
    id: 'vid-bairiya',
    index: '01',
    title: 'Bairiya (Official Music Video | Letters to My Ex)',
    year: '2026',
    credits: 'Iqlipse Nova · Starring Virti Vaghani & Iqlipse Nova',
    summary:
      'Lead visual chapter from his debut EP Letters to My Ex, directed by Shreya Jain with creative direction by Iqlipse Nova.',
    thumbnailUrl: UPLOADED_PHOTOS.coverBairiya,
    thumbnailPosition: 'object-[50%_42%]',
    badgeText: 'Official Artwork · Opens YouTube',
    youtubeUrl: 'https://www.youtube.com/@IqlipseNova/search?query=Bairiya+Iqlipse+Nova',
  },
  {
    id: 'vid-tum-ho-toh',
    index: '02',
    title: 'Tum Ho Toh (Official Music Video)',
    year: '2024',
    credits: 'Iqlipse Nova & Prakriti Kakar',
    summary:
      'Warm, sunlit visual storytelling uniting Iqlipse Nova and Prakriti Kakar for their November 2024 collaboration.',
    thumbnailUrl: UPLOADED_PHOTOS.coverTumHoToh,
    thumbnailPosition: 'object-[50%_28%]',
    badgeText: 'Official Video Still · Opens YouTube',
    youtubeUrl: 'https://www.youtube.com/@IqlipseNova/search?query=Tum+Ho+Toh+Iqlipse+Nova',
  },
  {
    id: 'vid-khwab',
    index: '03',
    title: 'Khwab (Official Visual & Stream)',
    year: '2023',
    credits: 'Iqlipse Nova & Aditya A',
    summary:
      'Mountain-horizon visual accompanying the March 2023 acoustic indie anthem with Aditya A.',
    thumbnailUrl: UPLOADED_PHOTOS.coverKhwab,
    thumbnailPosition: 'object-[50%_22%]',
    badgeText: 'Official Release · Opens YouTube',
    youtubeUrl: 'https://www.youtube.com/@IqlipseNova/search?query=Khwab+Iqlipse+Nova',
  },
  {
    id: 'vid-live-channel',
    index: '04',
    title: 'Iqlipse Nova Live & Official Channel',
    year: 'Live',
    credits: 'Iqlipse Nova · Official YouTube Performances',
    summary:
      'Explore full music videos including Dil Besabar, Gumshuda, Aakhri Saans, and live concert highlights on the official channel.',
    thumbnailUrl: UPLOADED_PHOTOS.liveBackdropWide,
    thumbnailPosition: 'object-[50%_54%]',
    badgeText: 'Live Stage · Opens YouTube',
    youtubeUrl: OFFICIAL_LINKS.youtube,
  },
];

export const VERIFIED_PAST_HIGHLIGHTS = [
  {
    title: 'Mumbai Showcase',
    venue: 'Nita Mukesh Ambani Cultural Centre (NMACC) & city stages',
    note: 'Documented live performance appearances in Mumbai.',
  },
  {
    title: 'Delhi-NCR & Noida',
    venue: 'DLF Mall of India & regional live showcases',
    note: 'Open-air and cultural appearances across Delhi-NCR.',
  },
  {
    title: 'Pune & University Circuits',
    venue: 'Cultural festivals & indie tour stops',
    note: 'Regular headlining sets across Indian college and youth festivals.',
  },
];

export const SOCIAL_PROFILES: SocialProfile[] = [
  {
    name: 'Spotify',
    handle: 'Iqlipse Nova · Official Artist Profile',
    platformType: 'Streaming',
    url: OFFICIAL_LINKS.spotify,
  },
  {
    name: 'YouTube',
    handle: '@IqlipseNova · Official Videos & Vlogs',
    platformType: 'Video',
    url: OFFICIAL_LINKS.youtube,
  },
  {
    name: 'Instagram',
    handle: '@iqlipse_nova · Visual Updates',
    platformType: 'Social',
    url: OFFICIAL_LINKS.instagram,
  },
  {
    name: 'Apple Music',
    handle: 'Iqlipse Nova · Catalog & EP',
    platformType: 'Streaming',
    url: OFFICIAL_LINKS.appleMusic,
  },
  {
    name: 'JioSaavn',
    handle: 'Iqlipse Nova · Indian Indie Stream',
    platformType: 'Streaming',
    url: OFFICIAL_LINKS.jioSaavn,
  },
];
