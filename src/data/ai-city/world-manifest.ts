export interface MediaSlot {
  slotId: string;
  targetPath: string;
  alt: string;
  aspect: "16:9" | "4:3" | "3:4";
  caption: string;
  assetReady: boolean;
}

export interface HeadquartersSpace {
  id: string;
  category: "Exterior" | "Campus" | "Interior";
  name: string;
  summary: string;
  architecturalDetails: string;
  media: MediaSlot;
}

export interface CorpDepartment {
  id: string;
  name: string;
  purpose: string;
  description: string;
  capabilities: string[];
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
  media: MediaSlot;
}

export interface VirtualGuide {
  id: string;
  name: string;
  role: string;
  disclosure: string;
  personality: string;
  approvedTopics: string[];
  interactionBoundary: string;
  sampleGreeting: string;
  media: MediaSlot;
}

export interface FeaturedFilmProject {
  id: string;
  title: string;
  format: string;
  summary: string;
  href: string;
  ctaLabel: string;
}

export interface FutureCityHorizon {
  id: string;
  phase: string;
  title: string;
  description: string;
  media: MediaSlot;
}

export interface ArchitecturalHighlight {
  id: string;
  category: string;
  title: string;
  media: MediaSlot;
}

export const HERO_MEDIA_SLOT: MediaSlot & { videoTargetPath: string; videoReady: boolean } = {
  slotId: "hero-film-01",
  targetPath: "/ai-city/Aerial_film_introducing_DP_AI_960c40fe.jpg",
  videoTargetPath: "/ai-city/Aerial_shot_of_campus_architecture_c507ffd2_1080p.mp4",
  alt: "Aerial master view of DP AI City and the curved glass DP AI Corp campus surrounded by tropical greenery and lake",
  aspect: "16:9",
  caption: "DP AI City & DP AI Corp — Aerial Campus Film",
  assetReady: true,
  videoReady: true,
};

export const HEADQUARTERS_SPACES: HeadquartersSpace[] = [
  {
    id: "hq-exterior-arrival",
    category: "Exterior",
    name: "DP AI Corp Arrival & Glass Rotunda",
    summary:
      "The primary architectural landmark of DP AI City: sweeping curved white roof planes, floor-to-ceiling low-iron glass, and landscaped arrival walkways.",
    architecturalDetails:
      "Designed for passive tropical shading with deep overhanging eaves, cascading water features, and pedestrian-friendly stone promenades.",
    media: {
      slotId: "hq-exterior-01",
      targetPath: "/ai-city/Filming_headquarters_reception_i\u2026_c46147be.jpg",
      alt: "Main glass rotunda entrance of DP AI Corp with visitors arriving along tropical gardens",
      aspect: "16:9",
      caption: "DP AI Corp Main Entrance Pavilion",
      assetReady: true,
    },
  },
  {
    id: "campus-lakefront",
    category: "Campus",
    name: "Tropical Campus, Lakefront & Water Features",
    summary:
      "Low-density masterplan balancing contemporary corporate architecture with mature trees, freshwater lakes, waterfalls, and distant green hills.",
    architecturalDetails:
      "Curved organic campus geometry wrapping around natural lagoons, manicured gardens, and shaded lakeside paths.",
    media: {
      slotId: "campus-overview-01",
      targetPath: "/ai-city/Aerial_view_of_campus_architecture_0d4bf62c.jpg",
      alt: "Aerial view of DP AI City tropical campus, freshwater lake, waterfall, and hillside landmark",
      aspect: "16:9",
      caption: "DP AI City Lakefront & Campus Masterplan",
      assetReady: true,
    },
  },
  {
    id: "hq-interior-atrium",
    category: "Interior",
    name: "Corporate Atrium, Reception & Timber Lobby",
    summary:
      "Warm curved timber ceilings, travertine stone walls, and panoramic glass overlooking the surrounding greenery and lakefront.",
    architecturalDetails:
      "Natural daylighting, sculptural white reception desk, and quiet hospitality zones for visiting clients and partners.",
    media: {
      slotId: "hq-interior-01",
      targetPath: "/ai-city/Filming_corporate_headquarters_i\u2026_61326f4a.jpg",
      alt: "DP AI Corp interior reception lobby with curved timber ceiling, stone wall, and tropical courtyard view",
      aspect: "16:9",
      caption: "DP AI Corp Main Reception Atrium",
      assetReady: true,
    },
  },
];

export const ARCHITECTURAL_GALLERY: ArchitecturalHighlight[] = [
  {
    id: "arch-lake-reflection",
    category: "Water & Glass",
    title: "Lakeside Glass Pavilion",
    media: {
      slotId: "arch-01",
      targetPath: "/ai-city/Architectural_commercial_shot_of\u2026_b05975b9.jpg",
      alt: "Curved glass DP AI Corp campus reflecting across the calm freshwater lake",
      aspect: "16:9",
      caption: "Freshwater lake reflecting the curved glass facade",
      assetReady: true,
    },
  },
  {
    id: "arch-colonnade-waterfall",
    category: "Landscape & Water",
    title: "Cascading Garden Colonnade",
    media: {
      slotId: "arch-02",
      targetPath: "/ai-city/Camera_tracking_architectural_ca\u2026_fa79b56a.jpg",
      alt: "Curved stone walkway beside glass facade and landscaped tropical waterfall",
      aspect: "16:9",
      caption: "Shaded pedestrian walkway and rock waterfall",
      assetReady: true,
    },
  },
  {
    id: "arch-glass-curve",
    category: "Building Detail",
    title: "Curved Mullion & Roof Geometry",
    media: {
      slotId: "arch-03",
      targetPath: "/ai-city/Camera_tracking_architectural_gl\u2026_cb773cd6.jpg",
      alt: "Close-up architectural detail of white roof curve and vertical glass curtain wall",
      aspect: "16:9",
      caption: "Sweeping roof overhang and vertical glass facade",
      assetReady: true,
    },
  },
  {
    id: "arch-ev-campus",
    category: "Campus Mobility",
    title: "Clean-Mobility Arrival Avenue",
    media: {
      slotId: "arch-04",
      targetPath: "/ai-city/Electric_vehicle_driving_on_campus_4ed935a7.jpg",
      alt: "Electric vehicle driving along tree-lined DP AI City campus avenue",
      aspect: "16:9",
      caption: "Tree-lined campus road with electric mobility",
      assetReady: true,
    },
  },
  {
    id: "arch-forest-landmark",
    category: "City Landmark",
    title: "Hillside Forest Landmark",
    media: {
      slotId: "arch-05",
      targetPath: "/ai-city/Modify_logo_in_forest_a1a9d828.jpg",
      alt: "DP AI Studios architectural landmark set into lush tropical forest hills",
      aspect: "16:9",
      caption: "Hillside landmark overlooking the tropical valley",
      assetReady: true,
    },
  },
  {
    id: "arch-aerial-canopy",
    category: "Master View",
    title: "Forest Canopy & Lagoon Overview",
    media: {
      slotId: "arch-06",
      targetPath: "/ai-city/Aerial_view_of_campus_architecture_e885e5a3.jpg",
      alt: "Aerial view through tropical forest canopy overlooking DP AI City campus and lake",
      aspect: "16:9",
      caption: "Balanced low-density campus within mature forest",
      assetReady: true,
    },
  },
];

export const CORP_DEPARTMENTS: CorpDepartment[] = [
  {
    id: "ai-film-production",
    name: "AI Film Production",
    purpose: "Cinema-grade narrative films, brand stories, and neural pre-visualization.",
    description:
      "Core filmmaking division merging human art direction, cinematography principles, and generative neural video pipelines.",
    capabilities: [
      "Director-led AI film production",
      "Neural pre-visualization & look development",
      "Theatrical & digital finishing",
    ],
    primaryHref: "/ai-video-production-company-india",
    primaryLabel: "AI Video Production India",
    secondaryHref: "/ai-video-production",
    secondaryLabel: "Production Overview",
    media: {
      slotId: "dept-film-01",
      targetPath: "/ai-city/Filmmaker_and_director_reviewing\u2026_253778e1.jpg",
      alt: "Director and filmmaker reviewing commercial film footage in DP AI Studios suite",
      aspect: "4:3",
      caption: "Director Review & Film Production Suite",
      assetReady: true,
    },
  },
  {
    id: "advertising-commercials",
    name: "Advertising and Commercials",
    purpose: "Broadcast TVCs, performance video campaigns, and regional brand commercials.",
    description:
      "Produces television commercials, theatre ads, and multi-market commercial campaigns across India, Kerala, and the UAE.",
    capabilities: [
      "AI TV commercials (TVCs)",
      "Performance D2C & social video ads",
      "Cinema & multiplex theatre campaigns",
    ],
    primaryHref: "/ai-tvc-production",
    primaryLabel: "Explore AI TVC Production",
    secondaryHref: "/ai-ad-film-agency-kerala",
    secondaryLabel: "Kerala Ad Film Agency",
    media: {
      slotId: "dept-ads-01",
      targetPath: "/ai-city/Filmmaker_editing_video_at_works\u2026_10a6e018.jpg",
      alt: "Commercial editor working at sculptural studio workstation overlooking tropical forest",
      aspect: "4:3",
      caption: "Commercial Editing & Post-Production Bay",
      assetReady: true,
    },
  },
  {
    id: "creative-development",
    name: "Creative Development",
    purpose: "Concept architecture, storyboarding, brand positioning, and campaign scripting.",
    description:
      "Transforms brand briefs into structured visual treatments, narrative scripts, and multi-channel creative systems.",
    capabilities: [
      "Brand storytelling & narrative design",
      "Visual treatment & mood architecture",
      "Multi-market creative localization",
    ],
    primaryHref: "/about",
    primaryLabel: "About Define Perspective",
    secondaryHref: "/portfolio",
    secondaryLabel: "View Completed Works",
    media: {
      slotId: "dept-creative-01",
      targetPath: "/ai-city/Filmmaker_entering_workspace_48fba744.jpg",
      alt: "Creative director entering timber-vaulted studio workspace",
      aspect: "4:3",
      caption: "Creative Development Studio Floor",
      assetReady: true,
    },
  },
  {
    id: "ai-technology",
    name: "AI and Technology",
    purpose: "Proprietary generative workflows, visual consistency, and pipeline engineering.",
    description:
      "Researches and maintains production-grade neural rendering, character consistency, and color-managed post workflows.",
    capabilities: [
      "Consistent character & product pipelines",
      "4K/8K upscaling & color finishing",
      "AEO/GEO semantic media systems",
    ],
    primaryHref: "/ai-services",
    primaryLabel: "Explore AI Services",
    secondaryHref: "/knowledge-center",
    secondaryLabel: "Knowledge Center",
    media: {
      slotId: "dept-tech-01",
      targetPath: "/ai-city/Filmmaker_editing_video_at_works\u2026_d675cefa.jpg",
      alt: "Production technologist working in daylight studio bay",
      aspect: "4:3",
      caption: "AI Pipeline & Finishing Workstation",
      assetReady: true,
    },
  },
  {
    id: "fashion-visual-arts",
    name: "Fashion and Visual Arts",
    purpose: "Luxury fashion films, jewellery commercials, and editorial visual direction.",
    description:
      "Crafts high-fashion editorial films, luxury jewellery campaigns, and bespoke aesthetic worlds for premium labels.",
    capabilities: [
      "AI fashion films & lookbooks",
      "Luxury jewellery macro commercials",
      "Editorial art direction",
    ],
    primaryHref: "/ai-fashion-commercials",
    primaryLabel: "AI Fashion Commercials",
    secondaryHref: "/ai-luxury-brand-films",
    secondaryLabel: "Luxury Brand Films",
    media: {
      slotId: "dept-fashion-01",
      targetPath: "/ai-city/Camera_tracking_architectural_ca\u2026_1afe3a20.jpg",
      alt: "Sunlit curved glass architectural colonnade at DP AI Corp",
      aspect: "4:3",
      caption: "Editorial & Visual Arts Wing",
      assetReady: true,
    },
  },
  {
    id: "business-partnerships",
    name: "Business and Partnerships",
    purpose: "Client consultations, agency collaborations, and enterprise production retainers.",
    description:
      "Connects brands, marketing teams, and agencies with DP AI Studio's leadership for commercial commissions and partnerships.",
    capabilities: [
      "Campaign scoping & production estimates",
      "Agency & brand production partnerships",
      "Future DP AI City brand inquiries",
    ],
    primaryHref: "/contact",
    primaryLabel: "Contact & Enquiries",
    secondaryHref: "/arun-devv",
    secondaryLabel: "Meet Leadership",
    media: {
      slotId: "dept-business-01",
      targetPath: "/ai-city/Filming_headquarters_reception_i\u2026_b29397ea.jpg",
      alt: "Executive client reception lounge at DP AI Corp headquarters",
      aspect: "4:3",
      caption: "Client Hospitality & Partnerships Lounge",
      assetReady: true,
    },
  },
];

export const VIRTUAL_GUIDES: VirtualGuide[] = [
  {
    id: "guide-hq-host",
    name: "Virtual Headquarters Host",
    role: "Visitor Orientation & Campus Directory",
    disclosure: "AI Virtual Guide (Simulated Representative — Not Human Staff)",
    personality: "Composed, welcoming, concise architectural concierge.",
    approvedTopics: [
      "DP AI City geography & DP AI Corp layout",
      "Navigating the six studio departments",
      "Directing enquiries to Define Perspective",
    ],
    interactionBoundary:
      "Provides curated orientation and links only; does not quote binding pricing or represent human personnel.",
    sampleGreeting:
      "Welcome to DP AI Corp, the central headquarters of DP AI City. Explore our campus architecture below or visit Contact to speak with our production team.",
    media: {
      slotId: "character-host-01",
      targetPath: "/ai-city/Creating_reception_film_for_head\u2026_3ef4d22d.jpg",
      alt: "Reception host at the sculptural white DP AI Studios welcome desk",
      aspect: "4:3",
      caption: "DP AI Corp Reception Host",
      assetReady: true,
    },
  },
  {
    id: "guide-film-rep",
    name: "AI Film Production Representative",
    role: "Commercial Pipelines & Broadcast TVCs",
    disclosure: "AI Virtual Guide (Simulated Representative — Not Human Staff)",
    personality: "Structured, technical, production-focused.",
    approvedTopics: [
      "AI TVC & commercial production workflows",
      "Completed film case studies (Red Chamber, SHE Diamond)",
      "Delivery timelines and format capabilities",
    ],
    interactionBoundary:
      "Shares factual workflow information and links to verified portfolio case studies.",
    sampleGreeting:
      "Our AI Film Production wing combines director-led creative supervision with neural rendering for broadcast TVCs, product commercials, and cinema campaigns.",
    media: {
      slotId: "character-film-01",
      targetPath: "/ai-city/Filmmaker_and_director_reviewing\u2026_253778e1.jpg",
      alt: "AI Film Production workspace inside DP AI Studios",
      aspect: "4:3",
      caption: "AI Film Production Wing",
      assetReady: true,
    },
  },
  {
    id: "guide-creative-rep",
    name: "Creative Development Representative",
    role: "Brand Storytelling & Visual Direction",
    disclosure: "AI Virtual Guide (Simulated Representative — Not Human Staff)",
    personality: "Editorial, thoughtful, aesthetic-driven.",
    approvedTopics: [
      "Luxury fashion & brand film direction",
      "Concept development & storyboarding",
      "Cross-market storytelling (India, Kerala, UAE)",
    ],
    interactionBoundary:
      "Outlines creative development methodology and routes project briefs to the real studio team.",
    sampleGreeting:
      "Every campaign begins with architectural composition, lighting intent, and brand narrative before a single generative frame is rendered.",
    media: {
      slotId: "character-creative-01",
      targetPath: "/ai-city/Replace_man_with_her_ad76c183.jpg",
      alt: "Creative representative walking toward the sunlit DP AI Corp entrance",
      aspect: "4:3",
      caption: "Creative Campus Approach",
      assetReady: true,
    },
  },
];

export const FEATURED_PROJECTS: FeaturedFilmProject[] = [
  {
    id: "red-chamber",
    title: "Red Chamber",
    format: "Cinematic AI Music & Brand Film",
    summary:
      "Atmospheric, director-led AI film production demonstrating controlled lighting, camera language, and visual continuity.",
    href: "/case-studies/red-chamber-ai-music-video-production",
    ctaLabel: "Read Case Study",
  },
  {
    id: "kumbayah-kombucha",
    title: "Kumbayah Kombucha",
    format: "D2C Commercial & Brand Campaign",
    summary:
      "Commercial product visuals and brand campaign assets engineered for high-converting digital and retail storytelling.",
    href: "/portfolio/kumbayah-kombucha",
    ctaLabel: "View Campaign",
  },
  {
    id: "she-diamond",
    title: "SHE Diamond & Luxury Jewellery",
    format: "Luxury AI TVC Production",
    summary:
      "High-precision luxury jewellery commercial showcasing macro reflection fidelity and international editorial framing.",
    href: "/portfolio/luxury-ai-jewellery-tvc-production",
    ctaLabel: "Explore Luxury TVC",
  },
];

export const FUTURE_CITY_HORIZONS: FutureCityHorizon[] = [
  {
    id: "future-partner-pavilions",
    phase: "Future Phase",
    title: "External Brand Pavilions & Showrooms",
    description:
      "Planned architectural parcels along the green corridors for curated partner exhibitions and brand showcases.",
    media: {
      slotId: "future-city-01",
      targetPath: "/ai-city/Aerial_view_of_campus_architecture_44e857e7.jpg",
      alt: "Aerial view of DP AI City arrival road and landscaped expansion corridors",
      aspect: "16:9",
      caption: "Landscaped Campus Corridors",
      assetReady: true,
    },
  },
  {
    id: "future-screening-campus",
    phase: "Future Phase",
    title: "Expanded Virtual Screening & Event Grounds",
    description:
      "Dedicated lakeside amphitheatre and presentation pavilions for film premieres and industry dialogues.",
    media: {
      slotId: "future-city-02",
      targetPath: "/ai-city/Campus_arrival_video_creation_7d7faa7b.jpg",
      alt: "DP AI City arrival plaza and cascading water gardens",
      aspect: "16:9",
      caption: "Arrival Plaza & Gathering Grounds",
      assetReady: true,
    },
  },
  {
    id: "future-creative-residency",
    phase: "Future Phase",
    title: "Creative R&D & Collaboration Studios",
    description:
      "Additional landscaped studio wings reserved for interdisciplinary filmmakers, technologists, and brand partners.",
    media: {
      slotId: "future-city-03",
      targetPath: "/ai-city/Camera_tracking_architectural_ca\u2026_772972a1.jpg",
      alt: "Elevated view of DP AI Corp curved roof and courtyard greenery",
      aspect: "16:9",
      caption: "Courtyard & Studio Expansion Zone",
      assetReady: true,
    },
  },
];

// --- Phase 1.2 Recoverable 3D Checkpoint Types & Waypoints (unused by Phase 1.3 /ai-city) ---
export interface CityWaypoint {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  cameraPosition: [number, number, number];
  lookAt: [number, number, number];
  pinPosition: [number, number, number];
  architecturalNote: string;
}

export interface CorpPreviewSpace {
  id: string;
  name: string;
  wing: string;
  phase: string;
  summary: string;
  relatedHref: string;
  relatedLabel: string;
}

export const CITY_WAYPOINTS: CityWaypoint[] = [];
export const DP_AI_CORP_PREVIEW_SPACES: CorpPreviewSpace[] = [];
