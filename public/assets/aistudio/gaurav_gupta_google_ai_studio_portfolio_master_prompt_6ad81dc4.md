# Gaurav Gupta — Google AI Studio Website Build Master Prompt & Content Spec

> **How to use this document in Google AI Studio (Build Mode):**
> 1. Open **Google AI Studio → Build → New App**.
> 2. Copy everything inside **SECTION A (THE MASTER PROMPT)** below and paste it directly into the Build Mode prompt box (or attach this `.md` file and type: *"Build the complete responsive Product Manager portfolio website exactly as specified in the attached master document."*).
> 3. Both finalized YouTube demo videos (`uSW-7v6niE8` for Nashik Bus Assistant and `DNdz5wOlkbo` for Jarvis) are already pre-wired with embed-ready URLs.
> 4. Because Google AI Studio's Build sandbox does not reliably serve uploaded binary images directly from chat prompts, use the generated `src/config/media.ts` file: sync the project to GitHub (via AI Studio **Settings → GitHub**) or download the ZIP, drop your unzipped images & GIFs into `/public/assets/`, and deploy via **Cloud Run** (1-click Publish in AI Studio) or **Vercel / Netlify / Cloudflare Pages**.

---

# SECTION A: COPY-PASTE MASTER PROMPT FOR GOOGLE AI STUDIO (BUILD MODE)

```markdown
Build a clean, modern, executive-grade Product Manager portfolio web application for **Gaurav Gupta**.

### 1. ARCHITECTURE & TECH STACK
- Build a **client-only React + TypeScript + Tailwind CSS** application (no Gemini API key or backend server required at runtime, so it deploys cleanly to Google Cloud Run or any static host).
- Use clean client-side view switching / hash or React Router navigation across 3 core views with smooth scroll-to-top on route change:
  1. **Homepage** (`/`)
  2. **Case Study A: Nashik Bus Assistant** (`/work/nashik-bus-assistant`)
  3. **Case Study B: Jarvis** (`/work/jarvis`)
- Create a single centralized asset configuration file **`src/config/media.ts`** containing all image paths, GIF paths, external links, and the live YouTube watch/embed URLs below:
  - `MEDIA.nba.demoVideoUrl`: `https://youtu.be/uSW-7v6niE8`
  - `MEDIA.nba.demoVideoEmbedUrl`: `https://www.youtube.com/embed/uSW-7v6niE8`
  - `MEDIA.jarvis.demoVideoUrl`: `https://youtu.be/DNdz5wOlkbo`
  - `MEDIA.jarvis.demoVideoEmbedUrl`: `https://www.youtube.com/embed/DNdz5wOlkbo`
- For every image/GIF slot, include a graceful, styled placeholder fallback (showing the exact filename and caption) if the local `/assets/...` file hasn't been mounted yet, plus a **click-to-zoom lightbox modal** so recruiters can inspect diagrams and UI screenshots clearly.

### 2. VISUAL DESIGN & UX SYSTEM — NORDIC PETROL & COPPER THEME
- **Aesthetic:** Light-first Scandinavian architectural PM portfolio with crisp surface contrast, high whitespace, sharp visual hierarchy, and thin `1px` hairline borders instead of heavy drop shadows. Zero clutter, zero stock photography, zero generic skill-bar percentages.
- **Color Theme (Nordic Petrol & Copper):**
  - **Surfaces & Borders:**
    - Main page background: cool mist-gray (`#F4F6F7`).
    - Elevated cards: pure white (`#FFFFFF`) framed by thin cool-gray hairline borders (`#D6DFE2`) rather than heavy drop shadows.
    - Nested panels & secondary surfaces: soft cool-slate (`#EBF0F2`).
    - Structural dividers: cool-gray hairline borders (`#D6DFE2`).
  - **Primary Brand Color (Deep Nordic Petrol Teal):**
    - Use deep Nordic petrol teal (`#0F4C5C`, hover `#0B3B48`) for primary action buttons, active navigation states, reading progress bar, and key highlights.
    - Pair with pure white button text (`#FFFFFF`) and soft seafoam-tinted pill backgrounds (`#E3F1F2`) for petrol-accented badges/tags.
  - **Secondary Accent (Warm Architectural Copper):**
    - Use warm architectural copper (`#B45A32`) for section eyebrows, category tags, and callout highlights.
    - Pair with pale apricot-tinted pill backgrounds (`#FBF0EA`).
  - **Typography Ink:**
    - Primary headings & primary body text: deep petrol-charcoal ink (`#102026`).
    - Secondary copy & metadata: muted slate-teal (`#4A626B`).
  - **Dark-Mode Media Containers:**
    - Frame dark-mode product screenshots and video embeds (especially Jarvis screens and demo players) inside a deep petrol-black container (`#0B161B`) with subtle dark-teal borders (`#1C343D`) so the media stands out cleanly.
  - **Semantic Status Colors (each on soft matching pill backgrounds):**
    - Success states: emerald-teal (`#0E7C66`) on soft mint-teal pill (`#E6F5F1`).
    - Warning states: warm amber (`#B4690E`) on soft amber pill (`#FDF4E7`).
    - Error states: deep crimson (`#A62639`) on soft rose pill (`#FBECEF`).
- **Typography:** `Plus Jakarta Sans` or `Inter` for headings and body; monospace (`JetBrains Mono`) for subtle metadata pills, metric callouts, and system tags (like `GROUNDING: CONTEXT-VERIFIED` or `Tokens Left: 10`).
- **Scannability Rules:**
  - Sticky minimal top navigation bar with subtle backdrop blur.
  - Reading progress bar at the top of both Case Study pages.
  - On desktop case study pages, include a subtle sticky left/right **Table of Contents** (`Overview`, `1. Stakes`, `2. Decisions`, `3. Walkthrough`, `4. Metrics & Guardrails`, `5. Impact`) that highlights the active section.
  - **Click-to-copy Email button** in the header/footer with an instant `"Email copied!"` toast notification.
  - All external links (Resume PDF, LinkedIn, Times of India articles, YouTube demos) must open in a new tab (`target="_blank" rel="noopener noreferrer"`).
  - Fully responsive across desktop, tablet, and mobile viewports.

---

### 3. EXACT CONTENT SPECIFICATION — HOMEPAGE (`/`)

#### 3.1 Sticky Navigation Bar
- **Left:** `Gaurav Gupta` (bold, clicking returns to Homepage) + subtle pill badge: `Product Manager`
- **Right Links:**
  - `Selected Work` (smooth-scrolls to `#selected-work`)
  - `Product Philosophy` (smooth-scrolls to `#philosophy`)
  - `Resume (PDF)` → `https://drive.google.com/file/d/1PkNAa0AXlT6hdB03-0DbqU939GRj3out/view?usp=sharing`
  - `LinkedIn` → `https://www.linkedin.com/in/gaurav-gupta-6b69a022a/`

#### 3.2 Hero Section (Above the Fold)
- **Eyebrow / Status Pill:** `Based in Bengaluru · Targeting Product Manager Roles`
- **H1 Positioning Headline:**
  > Product Manager turning complex, real-world workflows into simple, reliable products — from 0-to-1 builds to global enterprise scale.
- **Subheadline:**
  > IIT Kharagpur MBA and Computer Science engineer who takes messy user and business problems from discovery to working software. Experience spans enterprise analytics products at Wells Fargo, global retail marketplaces at Accenture, and consumer transit and AI apps built from scratch.
- **Primary CTAs:**
  - Primary solid button: `View Case Studies ↓` (scrolls to `#selected-work`)
  - Secondary outline button: `Resume (PDF) ↗`
  - Subtle text/icon link: `LinkedIn ↗`

#### 3.3 Credibility Proof Strip (4-Column Metric Grid directly below Hero)
Render as 4 crisp cards with bold numeric KPI + concise context:
1. **$20.55B Scale** — Unified cloud analytics product consolidating **30+ workflows** at Wells Fargo *(Manager Spotlight Award)*
2. **6 Global Markets** — Supported digital B2B marketplace operations across **6,000+ retail outlets** and **18 teams** at Accenture
3. **100% Migrated** — Led a **16-member India–US team** to migrate legacy reporting workflows to cloud infrastructure
4. **1 of 1,600 Built** — Shipped a working 0-to-1 AI web app out of **90,000+ learners** in Google for Startups

#### 3.4 Selected Work Grid (`#selected-work` — 2 Side-by-Side Flagship Cards on Desktop)
Both thumbnails must have an identical **16:9 aspect ratio** container so the cards align symmetrically.

**Card A: Nashik Bus Assistant**
- **Thumbnail Media:** `/assets/NBA_Project_Card_16x9_10s_2.gif` (10s looping GIF; fallback `/assets/00_Homepage_Card_NBA_Commuter_Map_View.png`)
- **Domain Tags:** `0-to-1 Mobile` · `Public Mobility` · `Two-Sided Platform`
- **Title:** `Making City Bus Travel Predictable for 70,000+ Daily Commuters (Nashik Bus Assistant)`
- **1-Sentence Pitch:** `Tested whether reliable arrival estimates could ease daily commuter uncertainty without costly GPS hardware; led a 7-member team to build a two-sided Android platform covering 90 routes, shipping a Google Play pilot beta and cutting route-lookup latency by ~2 minutes.`
- **Card Actions:**
  - Primary Button: `Read Case Study →` (navigates to `/work/nashik-bus-assistant`)
  - Secondary Link: `Watch Video Demo ↗` (opens YouTube embed modal for `https://www.youtube.com/embed/uSW-7v6niE8` or links to `https://youtu.be/uSW-7v6niE8`)

**Card B: Jarvis**
- **Thumbnail Media:** `/assets/Jarvis_Project_Card_16x9_10s.gif` (10s looping GIF; fallback `/assets/00_Homepage_Card_Jarvis_Hero_Screen.png`)
- **Domain Tags:** `0-to-1 AI Product` · `Voice-First UX` · `Google Cloud Run`
- **Title:** `Voice-First AI Assistant for People Managers (Jarvis)`
- **1-Sentence Pitch:** `Tested whether quick voice capture into structured team timelines could stop pre-1:1 context loss; solo-built a hybrid voice-and-click AI web app with source-only grounding on Google Cloud Run, shipping 1 of 1,600 working prototypes across 90,000+ learners in Google for Startups.`
- **Card Actions:**
  - Primary Button: `Read Case Study →` (navigates to `/work/jarvis`)
  - Secondary Link: `Watch Video Demo ↗` (opens YouTube embed modal for `https://www.youtube.com/embed/DNdz5wOlkbo` or links to `https://youtu.be/DNdz5wOlkbo`)
  - Optional Third Link (render only if `MEDIA.jarvis.livePrototypeUrl` is non-empty): `Try Live Prototype ↗`

#### 3.5 Product Philosophy (`#philosophy` — 3 Cards or Structured Editorial List)
Section Header: **How I Build Products** (Subtitle: *Three principles shaped by shipping across enterprise platforms, civic transit, and AI prototypes.*)
1. **Products don't fail in code—they fail in the ecosystem around them.**
   Solving a real user pain point is only half the job; if operational workflows, stakeholder incentives, or real-world infrastructure constraints aren't aligned, even well-built software sits on the shelf. I map the full system and validate adoption paths before committing engineering time.
   - Proof link (navigates to `/work/nashik-bus-assistant`): `How a city transit handover stalled a working beta in Nashik Bus Assistant →`
2. **Earn user trust with control before adding automation.**
   Smart features and AI should remove repetitive friction, never force users to gamble on a black box. Keeping humans in the loop—with clear source grounding, easy manual overrides, and simple fallbacks—is what turns a clever demo into a tool people rely on daily.
   - Proof link (navigates to `/work/jarvis`): `How I built grounded controls for sensitive manager notes in Jarvis →`
3. **Nail one recurring habit instead of chasing feature checklists.**
   Delivering one core workflow at a 9/10 beats shipping ten workflows at a 7/10. I start by cutting scope down to the sharpest daily pain point, pair every success metric with an explicit guardrail, and expand only after the core loop proves itself.
   - Proof link (navigates to `/work/jarvis`): `Why I cut 70% of v1 features to ship one daily loop in Jarvis →`

#### 3.6 Footer
- Left: `Gaurav Gupta` · `Based in Bengaluru · Targeting Product Manager Roles`
- Right:
  - Click-to-copy button: `gaurav.p.gupta1250@gmail.com` (copies to clipboard + shows toast)
  - `LinkedIn ↗` (`https://www.linkedin.com/in/gaurav-gupta-6b69a022a/`)
  - `Resume (PDF) ↗` (`https://drive.google.com/file/d/1PkNAa0AXlT6hdB03-0DbqU939GRj3out/view?usp=sharing`)

---

### 4. EXACT CONTENT SPECIFICATION — CASE STUDY A (`/work/nashik-bus-assistant`)

- **Back Link:** `← Back to All Work`
- **Title:** `Nashik Bus Assistant (NBA)`
- **Subtitle:** `Making City Bus Travel Predictable for 70,000+ Daily Commuters Without GPS Hardware`

- **BLUF Callout Box (Highlighted Top Card):**
  - **Bottom Line Up Front:** Led a 7-member team to design and deploy a Google Play pilot beta of a two-sided Android transit platform covering 90 Nashik city bus routes. Built to work without GPS hardware, the platform paired a commuter schedule app with a staff operations tool—demonstrating how low-cost software can improve daily travel predictability within real-world public infrastructure constraints.
  - **The 1-Sentence Pitch:** *My hypothesis was that reliable, easy-to-access arrival estimates would reduce daily travel uncertainty for Nashik bus commuters; I built a two-sided Android platform (`NBA` and `NBA Manage`) that delivered route timings without GPS hardware; it worked technically because digitized data for 90 routes and offline cloud sync gave riders instant schedule visibility; and my guardrail was capping daily staff edits with 7-day activity logs and defaulting to static schedules whenever live updates were unavailable.*

- **Metadata Summary Bar (4-column grid):**
  - **Role & Scope:** Product Lead & Scrum Master (0-to-1 build) — user discovery, product specs, 90-route data design, UI prototypes, cloud sync, agency coordination
  - **Team & Timeline:** 7-member cross-functional team · May 2018 – May 2019
  - **Status:** Pilot beta deployed on Google Play Store; city-wide rollout paused during Nashik's transit governance transition
  - **Primary Links:** `Watch 60s Demo Video` (jumps to embedded player / `https://youtu.be/uSW-7v6niE8`) · Optional `Project Page ↗` (`https://teamnba.github.io/NashikBusAssistant/` — configurable in `media.ts`)

- **Scene 1: The Stakes & User Problem**
  - Paragraph 1: Between 2016 and 2018, Nashik's city bus service was operating under tight financial and operational constraints—carrying ₹17.72 crore and ₹11.8 crore in annual operating losses while [running 110 active buses for a city of 1.7 million residents (Times of India, May 2018)](https://timesofindia.indiatimes.com/city/nashik/msrtc-to-continue-with-110-buses-for-city/articleshow/64040771.cms). At the same time, city transit responsibility was in the middle of a formal multi-year transition as the Nashik Municipal Corporation (NMC) [finalized its blueprint to take over urban bus operations from MSRTC (Times of India, Aug 2018)](https://timesofindia.indiatimes.com/city/nashik/nmc-plan-to-take-over-bus-service-from-msrtc-ready/articleshow/65545407.cms).
  - Paragraph 2: This environment created acute daily friction for two connected user groups. First, **students and daily commuters**—part of a 70,000+ daily rider base—regularly faced 30-to-90-minute waits at stops without knowing which bus was coming or when it would arrive. Second, **depot controllers and bus conductors** tracked schedules across 90 routes using manual registers and phone calls. Without digital visibility, commuters relied on word-of-mouth or shifted to private vehicles and autos, adding pressure to public transit ridership.
  - **Visual 1 (Full-width framed diagram, clickable to zoom):**
    - Source: `/assets/01_Scene1_Strategic_Tension_Diagram.png`
    - Caption: *Four-way ecosystem tension balancing commuter needs, MSRTC operational constraints, NMC's civic transition, and low-cost technology.*

- **Scene 2: Key Decisions & Trade-offs**
  Render as two structured Decision Cards with clear badges (`What We Said "No" To` and `The Trade-off`):
  - **Decision 1: Estimated Arrival Times Over Live GPS Tracking**
    - After 50+ commuter interviews and depot visits, we discovered our initial live-GPS concept was not feasible: buses did not have GPS hardware, bus-stop coordinates were incomplete, and adding tracking hardware across the fleet was outside the available budget.
    - **What we said "No" to:** Waiting for GPS infrastructure or building a static timetable viewer. Instead, we structured data for 90 routes and designed an estimate-based arrival model powered by route distances and staff departure updates.
    - **The trade-off:** Estimated arrivals assume typical travel speeds and are less precise during heavy traffic than live GPS; it remained the right call because it delivered immediate, zero-hardware predictability that could work with existing city resources.
  - **Decision 2: Two-Sided Operations Platform Over a Commuter-Only App**
    - **What we said "No" to:** Launching a standalone commuter app using unmaintained schedules or unverified crowdsourced reports. Accurate rider information depended entirely on the depot teams managing departures. We built a paired operational app (`NBA Manage`) with offline sync so controllers and conductors could update departure changes directly from the field, while keeping the commuter app zero-login for instant access.
    - **The trade-off:** Supporting a second user group added onboarding complexity, but it was essential to keep commuter data trustworthy.
  - **Visual 2 (Full-width framed diagram, clickable to zoom):**
    - Source: `/assets/02_Scene2_Solution_Exploration_GPS_vs_Heuristic_ETA.png`
    - Caption: *Constraint-driven pivot from hardware-heavy GPS tracking to a low-cost, two-sided estimated arrival platform.*

- **Scene 3: Solution Walkthrough & Execution Challenge**
  - **Embedded YouTube Video Player (Centered vertical 9:16 mobile frame inside `#0B161B` container):**
    - Embed iframe `src`: `https://www.youtube.com/embed/uSW-7v6niE8` (configured via `MEDIA.nba.demoVideoEmbedUrl`, with `allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"` and `allowFullScreen`).
    - Label: `60-Second Product Walkthrough (With Background Music)`
  - **Annotated Mobile Screens Gallery (Clean 4-card responsive grid on phone frames, clickable to zoom):**
    1. `/assets/03_Scene3_Commuter_App_Route_Search.png` — **Commuter Route Discovery:** Zero-login search displaying direct city bus routes between a rider's origin and destination stops.
    2. `/assets/04_Scene3_Commuter_App_Stop_by_Stop_ETA.png` — **Commuter Arrival Timeline & Offline Mode:** English and Marathi interface synced via Firebase offline storage for 2G/3G networks, showing stop-by-stop estimated arrivals, cumulative distances, saved commutes, and arrival alarms.
    3. `/assets/05_Scene3_Staff_App_Token_Guardrail.png` — **Staff Schedule Safeguards (`NBA Manage`):** Role-based mobile app secured with phone OTP login, capping conductors at `Tokens Left: 10` daily edits with 7-day activity logs.
    4. `/assets/06_Scene3_Staff_App_Timetable_Editor.png` — **Live Timetable Editor (`NBA Manage`):** Enables controllers and conductors to add, edit, or delete departure times directly from depots with real-time Firebase sync.
  - **Execution Challenge Callout Card — Navigating an Institutional Transition:**
    - Local depot leadership and transit staff were supportive during discovery, sharing operational route data and reviewing early prototypes. After securing college funding and deploying our pilot beta on the Google Play Store, we explored a broader city rollout. However, because Nashik's city bus service was actively transitioning from MSRTC to NMC, long-term governance and formal launch approvals—including budgeting reviews and headquarters sign-off—naturally paused while municipal ownership was finalized. The challenge taught us that solving a real user problem still requires alignment with an organization's active transition timeline and decision-making mandate.

- **Section 4: Pilot Metrics, Guardrails & Launch Readiness**
  - Italicized transparency note: *Because NBA paused at the Play Store pilot beta stage prior to public launch, these metrics represent the measurement plan and operational safeguards designed for a proposed city pilot.*
  - Render as a clean 2x2 grid:
    1. **Primary Success Metric (North Star):** **Weekly Repeat Commuter Lookups** (paired with **Arrival Estimate Reliability**—the share of spot-checked buses arriving within ±10 minutes of the displayed estimate). Repeat usage proves riders trust the estimates enough to change how they plan daily commutes.
    2. **Leading Indicators (Pilot Tracking):** Daily staff update rate (% of pilot-route departures confirmed in `NBA Manage`), saved-route adoption, and Marathi vs. English search completion rate.
    3. **Guardrails Built Into the Beta:** Role-based access control (OTP + 2-step controller login), a **10-edit daily token cap** for conductors, **7-day audit logs** to trace errors, and offline local caching for low-network areas.
    4. **Pilot Pause / Fallback Condition:** If daily staff update compliance on a pilot route dropped below **70% for 5 consecutive days**, or spot-checked arrivals drifted by **more than 10 minutes on >25% of trips**, pause live updates on that route and revert riders to a clearly labeled *"Standard Timetable"* view to preserve user trust.

- **Section 5: Impact & Transferable Insight**
  - **Quantified Outcomes & Validation:** Earned college funding and deployed a working Google Play **pilot beta** covering **90 cleaned and structured bus routes** built for Nashik's **70,000+ daily commuter** ecosystem. Engineering optimizations to our route query and JSON data structure cut in-app data processing time by **~2 minutes**, and the project was selected for the **CSI Nashik / DISQ Regional Level Project Competition (2019)**. *(Our Smart City proposal modeled a target 20% reduction in wait uncertainty and 15% ridership/revenue upside at scale, though live city impact remained unmeasured due to the governance transition.)*
  - **What Changed & Retrospective:** When NMC formally [launched its independent municipal bus service (*Citilinc*) in July 2021](https://timesofindia.indiatimes.com/city/nashik/nashik-city-bus-service-starts-with-50-vehicles-on-9-routes/articleshow/84249375.cms), it reinforced our core takeaway about transit ownership. Next time, I would **validate long-term institutional ownership before writing code**—mapping MSRTC and NMC decision rights upfront and securing a scoped 2-route pilot agreement with the incoming municipal operator as a prerequisite to full development.

- **Next Case Study Footer Banner:** `Next Case Study → Voice-First AI Assistant for People Managers (Jarvis)`

---

### 5. EXACT CONTENT SPECIFICATION — CASE STUDY B (`/work/jarvis`)

- **Back Link:** `← Back to All Work`
- **Title:** `Jarvis`
- **Subtitle:** `A Voice-First AI Memory Assistant Helping People Managers Capture Context Between Back-to-Back Meetings`

- **BLUF Callout Box (Highlighted Top Card):**
  - **Bottom Line Up Front:** Built and deployed a working 0-to-1 voice-first AI web app on Google Cloud Run during [Google for Startups' *Startup School: Prompt to Prototype* (Times of India)](https://timesofindia.indiatimes.com/technology/tech-news/google-for-startups-india-unveils-ai-skilling-program-for-early-stage-founders/articleshow/125108298.cms), shipping 1 of 1,600 working prototypes submitted across 90,000+ learners. Jarvis turns quick post-meeting voice notes into structured, searchable team profiles and grounded reminders—paired with human-in-the-loop editing controls built for sensitive people data.
  - **The 1-Sentence Pitch:** *My hypothesis was that fast voice capture into structured team timelines would stop busy managers from losing critical 1:1 context; I built a voice-and-click AI assistant (Jarvis) backed by individual People profiles and grounded retrieval; it worked in solo testing because spoken updates became clean, dated profile entries that powered instant pre-meeting answers; and my guardrail was strict source-only prompting, explicit refusal when facts are missing, and one-click manual editing with zero automatic email sending.*

- **Metadata Summary Bar (4-column grid):**
  - **Role & Scope:** Solo Product Manager & Builder (0-to-1 prototype) — problem discovery, PRD/JTBD specs, MVP scoping, system prompt design, UI flows, Cloud Run deployment
  - **Team & Timeline:** Solo build · Dec 2025 – Jan 2026 (~4 weeks)
  - **Status:** Live Cloud Run competition prototype (self-tested across realistic manager scenarios; pilot cohort planned next)
  - **Primary Links:** `Watch 70s Voiceover Demo` (jumps to embedded player / `https://youtu.be/DNdz5wOlkbo`) · Optional `Try Live Prototype ↗` (configurable in `media.ts`)

- **Scene 1: The Stakes & User Problem**
  - Paragraph 1: People managers leading **8–12 direct reports** spend **30–40% of their week** on people admin while jumping between back-to-back meetings. Because typing structured notes rarely fits between calls, key details—wins, blockers, personal milestones, and verbal promises—scatter across sticky notes, chat threads, and memory.
  - Paragraph 2: The result: unprepared 1:1s, forgotten commitments, and performance reviews driven by recent memory instead of six months of facts—eroding team trust and fueling manager burnout.
  - **Visual 1 (Full-width framed diagram, clickable to zoom):**
    - Source: `/assets/01_Scene1_Before_Manager_Context_Loss_Diagram.png`
    - Caption: *How back-to-back meetings and scattered notes lead to context loss and recency bias.*

- **Scene 2: Key Decisions & Trade-offs**
  Render as two structured Decision Cards:
  - **Decision 1: Narrow v1 to One Daily Loop Instead of an All-in-One Manager Suite**
    - **What I said "No" to:** Slack/Teams ingestion, an HR policy bot, negotiation coaching, and auto-generated promo packets.
    - **What I built instead:** One core habit—*speak after a meeting → file structured notes to a person's timeline → query context before the next 1:1*.
    - **The trade-off:** Managers must trigger Jarvis manually without chat integrations, but cutting 70% of scope avoided enterprise security blockers and delivered one reliable daily loop in 4 weeks.
  - **Decision 2: Hybrid Voice + Click Controls Over a Hands-Free Autonomous Agent**
    - **What I said "No" to:** A voice-only interface and automated email sending.
    - **What I built instead:** Editable, deletable timeline cards, full click navigation across workspaces, and human-reviewed email drafts.
    - **The trade-off:** Slightly less hands-free speed, but essential trust and safety when handling sensitive HR and employee feedback.

- **Scene 3: Solution Walkthrough & Execution Challenge**
  - **Embedded YouTube Video Player (Full-width 16:9 dark-framed player inside `#0B161B` container):**
    - Embed iframe `src`: `https://www.youtube.com/embed/DNdz5wOlkbo` (configured via `MEDIA.jarvis.demoVideoEmbedUrl`, with `allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"` and `allowFullScreen`).
    - Label: `70-Second Narrated Product Walkthrough (Voiceover + Captions)`
  - **Annotated Web App Screens (2x2 clean dark-framed gallery, clickable to zoom):**
    1. `/assets/02_Scene3_People_Profile_Voice_Summary_and_Edit.png` — **Voice-to-Structured People Timeline:** Spoken post-meeting thoughts are distilled into concise, dated entries under each team member's profile—with one-click edit and delete buttons to fix misheard words or redact sensitive details.
    2. `/assets/03_Scene3_Grounded_QA_Context_Verified.png` — **Context-Verified Retrieval:** Asking *"What challenges is Rohit facing?"* pulls strictly from Rohit's saved records and surfaces an explicit `GROUNDING: CONTEXT-VERIFIED` indicator rather than generic advice.
    3. `/assets/04_Scene3_PreMeeting_Schedule_Briefing.png` — **Pre-Meeting 1:1 Briefing:** Connects upcoming 1:1 reminders (e.g., Friday 11:30 AM with Ananya) with saved discussion topics from prior notes.
    4. `/assets/05_Scene3_Reminders_Workspace.png` — **Hybrid Clickable Reminders Workspace:** Full click-editable card view proving reliability when speaking aloud isn't practical in an office.
  - **Execution Challenge Callout Card — Stopping AI Guesswork & Moving Beyond Local Scripts:**
    - My first prototype prompt targeted a local Python/Streamlit script storing notes in flat folders, which made responsive voice capture and reliable retrieval clumsy. Moving to Google AI Studio and deploying on Google Cloud Run solved the web experience, but surfaced a classic AI failure mode: when a profile had sparse data, the model tried to be "helpful" by extrapolating. I tightened the V2 system instructions to enforce strict minimum-context grounding—requiring Jarvis to read only relevant profiles, refuse to invent missing facts, and ask one clear follow-up question instead of guessing.

- **Section 4: Pilot Metrics, Guardrails & AI Production Readiness**
  - Italicized transparency note: *Because Jarvis is currently a self-tested competition prototype, these targets define the evaluation framework and production safeguards required before onboarding external pilot managers.*
  - **Metrics & Stop Conditions (3-column row):**
    - **North Star Metric:** **Weekly Active Pre-Meeting Briefings** — % of scheduled 1:1s where a manager logs or retrieves context in Jarvis within 24 hours of the meeting. Repeat pre-1:1 usage proves Jarvis actually replaces scattered notes.
    - **Tracking Metrics:** Voice-to-note save rate, manual edit/correction rate on AI summaries, and 4-week manager retention.
    - **Guardrail & Stop Condition:** Track **ungrounded/hallucinated answer rate** and **wrong-person filing rate** during pilot reviews. Pause rollout and fall back to keyword search + raw transcript storage if ungrounded answers exceed **2%** on weekly spot checks or if users edit/delete **>30%** of summarized notes.
  - **AI Production Readiness Block ("Close the Doors" — 3 distinct sub-cards):**
    1. **Why AI Over Deterministic Logic:** Standard forms fail between meetings because managers won't manually tag messy spoken thoughts into profiles, dates, and action items; LLMs excel at turning unstructured speech into clean structured entries and synthesizing themes across months of notes.
    2. **Latency–Cost–Quality Trade-off:** Route fast, high-volume tasks (voice cleanup, bullet filing, reminder lookup) to **Gemini Flash** for low latency and token cost, reserving **Gemini Pro** for deeper multi-month synthesis (like quarterly review prep)—paired with low temperature for factual consistency and Cloud Run billing alerts.
    3. **Evals, Privacy & Staged Rollout:** Build a 50-query offline **"golden set"** (covering multi-person recall, missing-data refusals, and sensitive HR edge cases) before external launch; add authentication, server-side API keys via Secret Manager, and rate limiting; then roll out to a **5–10 manager internal opt-in pilot** before broader release.

- **Section 5: Impact & Transferable Insight**
  - **Validation & Competition Outcome:** Completed Google for Startups' *Startup School: Prompt to Prototype* certification and shipped a working Cloud Run web app—becoming **1 of 1,600 working prototypes submitted out of 90,000+ enrolled learners**. Across structured solo test scenarios (multi-profile voice logging, cross-profile challenge recall, and schedule lookups), Jarvis reliably structured spoken updates and returned context-grounded answers with editable records.
  - **What Changed & Retrospective:** Studying the top 5 Innovation Showcase projects reinforced a sharp lesson for AI products: **focus beats breadth**—winning a single narrow workflow at 9/10 quality matters far more than covering ten workflows at 7/10. Next time, I would **run a 1-week "Wizard of Oz" voice-note test with 5 real people managers before writing prompts** to validate how comfortable they feel speaking sensitive employee feedback aloud in an office setting, and build an automated 50-case evaluation suite right alongside v1.

- **Next Case Study Footer Banner:** `Next Case Study → Making City Bus Travel Predictable (Nashik Bus Assistant)`
```

---

# SECTION B: MEDIA & ASSET MANIFEST (`public/assets/` & Live Video URLs)

Place these exact 15 visual files into `public/assets/` (when synced to GitHub / local export) OR upload them to a public host (GitHub raw / Cloudinary / Google Cloud Storage bucket) and paste their URLs into `src/config/media.ts`.

| Slot | Exact File Name | Source Archive / File |
| :--- | :--- | :--- |
| **Homepage Card A (10s GIF)** | `NBA_Project_Card_16x9_10s_2.gif` | Downloaded earlier |
| **Homepage Card A (Static Fallback)** | `00_Homepage_Card_NBA_Commuter_Map_View.png` | `Nashik_Bus_Assistant_Portfolio_Visuals.zip` |
| **Homepage Card B (10s GIF)** | `Jarvis_Project_Card_16x9_10s.gif` | Downloaded earlier |
| **Homepage Card B (Static Fallback)** | `00_Homepage_Card_Jarvis_Hero_Screen.png` | `Jarvis_Portfolio_Visuals.zip` |
| **NBA Scene 1 Diagram** | `01_Scene1_Strategic_Tension_Diagram.png` | `Nashik_Bus_Assistant_Portfolio_Visuals.zip` |
| **NBA Scene 2 Diagram** | `02_Scene2_Solution_Exploration_GPS_vs_Heuristic_ETA.png` | `Nashik_Bus_Assistant_Portfolio_Visuals.zip` |
| **NBA Scene 3 Screen 1** | `03_Scene3_Commuter_App_Route_Search.png` | `Nashik_Bus_Assistant_Portfolio_Visuals.zip` |
| **NBA Scene 3 Screen 2** | `04_Scene3_Commuter_App_Stop_by_Stop_ETA.png` | `Nashik_Bus_Assistant_Portfolio_Visuals.zip` |
| **NBA Scene 3 Screen 3** | `05_Scene3_Staff_App_Token_Guardrail.png` | `Nashik_Bus_Assistant_Portfolio_Visuals.zip` |
| **NBA Scene 3 Screen 4** | `06_Scene3_Staff_App_Timetable_Editor.png` | `Nashik_Bus_Assistant_Portfolio_Visuals.zip` |
| **Jarvis Scene 1 Diagram** | `01_Scene1_Before_Manager_Context_Loss_Diagram.png` | `Jarvis_Portfolio_Visuals.zip` |
| **Jarvis Scene 3 Screen 1** | `02_Scene3_People_Profile_Voice_Summary_and_Edit.png` | `Jarvis_Portfolio_Visuals.zip` |
| **Jarvis Scene 3 Screen 2** | `03_Scene3_Grounded_QA_Context_Verified.png` | `Jarvis_Portfolio_Visuals.zip` |
| **Jarvis Scene 3 Screen 3** | `04_Scene3_PreMeeting_Schedule_Briefing.png` | `Jarvis_Portfolio_Visuals.zip` |
| **Jarvis Scene 3 Screen 4** | `05_Scene3_Reminders_Workspace.png` | `Jarvis_Portfolio_Visuals.zip` |

### Final Live Demo Videos (Pre-Wired with Embedding Enabled)
| Project | Watch URL | Embed URL (`src/config/media.ts`) |
| :--- | :--- | :--- |
| **Nashik Bus Assistant** | `https://youtu.be/uSW-7v6niE8` | `https://www.youtube.com/embed/uSW-7v6niE8` |
| **Jarvis** | `https://youtu.be/DNdz5wOlkbo` | `https://www.youtube.com/embed/DNdz5wOlkbo` |

---

# SECTION C: STEP-BY-STEP DEPLOYMENT PLAYBOOK (GOOGLE AI STUDIO)

1. **Generate the Site:** Open **Google AI Studio → Build → New App**, paste Section A, and click **Build**.
2. **Iterate on UI:** Use the **Annotate** tool in AI Studio Preview to tweak spacing, fonts, or card heights visually (e.g., *"Make the Proof Strip cards slightly more compact on desktop"*).
3. **Wire Up Your Images & GIFs (Videos Are Already Live):**
   - **Videos:** Both YouTube embeds (`uSW-7v6niE8` and `DNdz5wOlkbo`) will play immediately inside the preview and live deployment.
   - **Images & GIFs:** In AI Studio, open **Settings → GitHub** and sync your app to a new GitHub repo. Add your 15 visual files into `public/assets/` in that repo (or host them in a public GitHub repo / Google Cloud Storage bucket / Cloudinary) and update the URLs in `src/config/media.ts`.
4. **Publish Live:**
   - **Option 1 (Fastest — 1-Click Cloud Run):** Click **Publish** in Google AI Studio to deploy on Cloud Run (generates a free `.ai.studio` / `.run.app` URL; you can map a custom domain like `gauravgupta.in` in Cloud Run Domain Mappings).
   - **Option 2 (Zero-Billing Static Hosting):** Since the app is 100% client-side with no API keys, connect the synced GitHub repo to **Vercel**, **Netlify**, or **Cloudflare Pages** for free global CDN hosting and automatic HTTPS.
5. **Final 2-Minute Incognito QA Check:**
   - Test Resume PDF link (`1PkNAa0AXlT6hdB03-0DbqU939GRj3out`) in an Incognito tab to verify Google Drive sharing is set to **Anyone with the link → Viewer**.
   - Test click-to-copy email (`gaurav.p.gupta1250@gmail.com`) and verify inbox alignment with your resume PDF.
   - Verify both embedded YouTube videos play cleanly with sound and captions on mobile and desktop.