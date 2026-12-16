export type PlaceholderVariant =
  | 'nba-card'
  | 'jarvis-card'
  | 'nba-tension'
  | 'nba-pivot'
  | 'nba-screen-search'
  | 'nba-screen-eta'
  | 'nba-screen-token'
  | 'nba-screen-editor'
  | 'jarvis-context-loss'
  | 'jarvis-screen-profile'
  | 'jarvis-screen-qa'
  | 'jarvis-screen-briefing'
  | 'jarvis-screen-reminders';

export interface MediaAsset {
  src: string;
  fallbackSrc?: string;
  alt: string;
  caption: string;
  darkSurface?: boolean;
  variant: PlaceholderVariant;
}

export const PROFILE = {
  name: 'Gaurav Gupta',
  role: 'Product Manager',
  locationStatus: 'Based in Bengaluru · Targeting Product Manager Roles',
  email: 'gupta.gaurav.iitkgp@gmail.com',
  resumeUrl:
    'https://drive.google.com/file/d/1PkNAa0AXlT6hdB03-0DbqU939GRj3out/view?usp=sharing',
  linkedinUrl: 'https://www.linkedin.com/in/gaurav-gupta-6b69a022a/',
} as const;

export const EXTERNAL_REFERENCES = {
  nba: {
    toiBuses2018:
      'https://timesofindia.indiatimes.com/city/nashik/msrtc-to-continue-with-110-buses-for-city/articleshow/64040771.cms',
    toiTakeover2018:
      'https://timesofindia.indiatimes.com/city/nashik/nmc-plan-to-take-over-bus-service-from-msrtc-ready/articleshow/65545407.cms',
    toiCitilinc2021:
      'https://timesofindia.indiatimes.com/city/nashik/nashik-city-bus-service-starts-with-50-vehicles-on-9-routes/articleshow/84249375.cms',
  },
  jarvis: {
    toiStartupSchool:
      'https://timesofindia.indiatimes.com/technology/tech-news/google-for-startups-india-unveils-ai-skilling-program-for-early-stage-founders/articleshow/125108298.cms',
  },
} as const;

/**
 * Centralized Media & Asset Manifest.
 * Drop the 15 visual files into `/public/assets/` (or replace paths with CDN/GitHub raw URLs).
 * Both YouTube demos are pre-wired with embed-ready URLs.
 */
export const MEDIA = {
  nba: {
    demoVideoUrl: 'https://youtu.be/uSW-7v6niE8',
    demoVideoEmbedUrl: 'https://www.youtube.com/embed/uSW-7v6niE8',
    projectPageUrl: 'https://teamnba.github.io/NashikBusAssistant/',
    cardThumbnail: {
      src: '/assets/NBA_Project_Card_16x9_10s_2.gif',
      fallbackSrc: '/assets/00_Homepage_Card_NBA_Commuter_Map_View.png',
      alt: 'Nashik Bus Assistant commuter route discovery and map view preview',
      caption: 'Nashik Bus Assistant — Commuter route discovery & estimated arrival view',
      darkSurface: false,
      variant: 'nba-card',
    } satisfies MediaAsset,
    scene1Diagram: {
      src: '/assets/01_Scene1_Strategic_Tension_Diagram.png',
      alt: 'Four-way ecosystem tension diagram balancing commuter needs, MSRTC constraints, NMC civic transition, and low-cost technology',
      caption:
        'Four-way ecosystem tension balancing commuter needs, MSRTC operational constraints, NMC’s civic transition, and low-cost technology.',
      darkSurface: false,
      variant: 'nba-tension',
    } satisfies MediaAsset,
    scene2Diagram: {
      src: '/assets/02_Scene2_Solution_Exploration_GPS_vs_Heuristic_ETA.png',
      alt: 'Solution exploration comparing hardware-heavy live GPS tracking vs heuristic ETA two-sided platform',
      caption:
        'Constraint-driven pivot from hardware-heavy GPS tracking to a low-cost ETA system connecting commuters and bus staff.',
      darkSurface: false,
      variant: 'nba-pivot',
    } satisfies MediaAsset,
    screens: [
      {
        id: 'nba-screen-1',
        title: 'Commuter Route Discovery',
        description:
          'Zero-login search displaying direct city bus routes between a rider’s origin and destination stops.',
        asset: {
          src: '/assets/03_Scene3_Commuter_App_Route_Search.png',
          alt: 'Nashik Bus Assistant commuter route search screen',
          caption:
            'Commuter Route Discovery — Zero-login search displaying direct city bus routes between origin and destination stops.',
          darkSurface: false,
          variant: 'nba-screen-search',
        } satisfies MediaAsset,
      },
      {
        id: 'nba-screen-2',
        title: 'Commuter Arrival Timeline & Offline Mode',
        description:
          'English and Marathi interface synced via Firebase offline storage for 2G/3G networks, showing stop-by-stop estimated arrivals, cumulative distances, saved commutes, and arrival alarms.',
        asset: {
          src: '/assets/04_Scene3_Commuter_App_Stop_by_Stop_ETA.png',
          alt: 'Nashik Bus Assistant stop-by-stop ETA timeline screen',
          caption:
            'Commuter Arrival Timeline & Offline Mode — English and Marathi stop-by-stop ETAs with Firebase offline storage.',
          darkSurface: false,
          variant: 'nba-screen-eta',
        } satisfies MediaAsset,
      },
      {
        id: 'nba-screen-3',
        title: 'Staff Schedule Safeguards (NBA Manage)',
        badge: 'Tokens Left: 10',
        description:
          'Role-based mobile app secured with phone OTP login, capping conductors at Tokens Left: 10 daily edits with 7-day activity logs.',
        asset: {
          src: '/assets/05_Scene3_Staff_App_Token_Guardrail.png',
          alt: 'NBA Manage staff app showing Tokens Left: 10 daily edit guardrail',
          caption:
            'Staff Schedule Safeguards (NBA Manage) — Phone OTP login capping conductors at Tokens Left: 10 daily edits with 7-day activity logs.',
          darkSurface: false,
          variant: 'nba-screen-token',
        } satisfies MediaAsset,
      },
      {
        id: 'nba-screen-4',
        title: 'Live Timetable Editor (NBA Manage)',
        description:
          'Enables controllers and conductors to add, edit, or delete departure times directly from depots with real-time Firebase sync.',
        asset: {
          src: '/assets/06_Scene3_Staff_App_Timetable_Editor.png',
          alt: 'NBA Manage live timetable editor screen',
          caption:
            'Live Timetable Editor (NBA Manage) — Real-time Firebase sync for depot controllers and conductors.',
          darkSurface: false,
          variant: 'nba-screen-editor',
        } satisfies MediaAsset,
      },
    ],
  },
  jarvis: {
    demoVideoUrl: 'https://youtu.be/DNdz5wOlkbo',
    demoVideoEmbedUrl: 'https://www.youtube.com/embed/DNdz5wOlkbo',
    /**
     * Populate with your live Google Cloud Run URL to show the optional
     * "Try Live Prototype ↗" CTA on the Homepage card and Jarvis Case Study header.
     */
    livePrototypeUrl: '',
    cardThumbnail: {
      src: '/assets/Jarvis_Project_Card_16x9_10s.gif',
      fallbackSrc: '/assets/00_Homepage_Card_Jarvis_Hero_Screen.png',
      alt: 'Jarvis voice-first AI assistant for people managers interface preview',
      caption: 'Jarvis — Voice-first AI memory assistant & structured team timeline',
      darkSurface: true,
      variant: 'jarvis-card',
    } satisfies MediaAsset,
    scene1Diagram: {
      src: '/assets/01_Scene1_Before_Manager_Context_Loss_Diagram.png',
      alt: 'Diagram showing how back-to-back meetings and scattered notes cause context loss and recency bias',
      caption:
        'How back-to-back meetings and scattered notes lead to context loss and recency bias.',
      darkSurface: false,
      variant: 'jarvis-context-loss',
    } satisfies MediaAsset,
    screens: [
      {
        id: 'jarvis-screen-1',
        title: 'Voice-to-Structured People Timeline',
        description:
          'Spoken post-meeting thoughts are distilled into concise, dated entries under each team member’s profile—with one-click edit and delete buttons to fix misheard words or redact sensitive details.',
        asset: {
          src: '/assets/02_Scene3_People_Profile_Voice_Summary_and_Edit.png',
          alt: 'Jarvis People profile with voice summary and edit controls',
          caption:
            'Voice-to-Structured People Timeline — Dated profile entries with one-click edit and delete controls.',
          darkSurface: true,
          variant: 'jarvis-screen-profile',
        } satisfies MediaAsset,
      },
      {
        id: 'jarvis-screen-2',
        title: 'Context-Verified Retrieval',
        badge: 'GROUNDING: CONTEXT-VERIFIED',
        description:
          'Asking "What challenges is Rohit facing?" pulls strictly from Rohit’s saved records and surfaces an explicit GROUNDING: CONTEXT-VERIFIED indicator rather than generic advice.',
        asset: {
          src: '/assets/03_Scene3_Grounded_QA_Context_Verified.png',
          alt: 'Jarvis grounded Q&A showing GROUNDING: CONTEXT-VERIFIED indicator',
          caption:
            'Context-Verified Retrieval — Pulls strictly from saved team records with explicit GROUNDING: CONTEXT-VERIFIED status.',
          darkSurface: true,
          variant: 'jarvis-screen-qa',
        } satisfies MediaAsset,
      },
      {
        id: 'jarvis-screen-3',
        title: 'Pre-Meeting 1:1 Briefing',
        description:
          'Connects upcoming 1:1 reminders (e.g., Friday 11:30 AM with Ananya) with saved discussion topics from prior notes.',
        asset: {
          src: '/assets/04_Scene3_PreMeeting_Schedule_Briefing.png',
          alt: 'Jarvis pre-meeting schedule briefing for upcoming 1:1',
          caption:
            'Pre-Meeting 1:1 Briefing — Connects upcoming 1:1 reminders with saved discussion topics.',
          darkSurface: true,
          variant: 'jarvis-screen-briefing',
        } satisfies MediaAsset,
      },
      {
        id: 'jarvis-screen-4',
        title: 'Hybrid Clickable Reminders Workspace',
        description:
          'Full click-editable card view proving reliability when speaking aloud isn’t practical in an office.',
        asset: {
          src: '/assets/05_Scene3_Reminders_Workspace.png',
          alt: 'Jarvis clickable reminders workspace',
          caption:
            'Hybrid Clickable Reminders Workspace — Full click-editable card view for office environments.',
          darkSurface: true,
          variant: 'jarvis-screen-reminders',
        } satisfies MediaAsset,
      },
    ],
  },
} as const;
