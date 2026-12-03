import { Project } from '../types';
import kenuchSolarImg from '../assets/images/project_kenuch_solar_1794351045327.webp';
import awaDecorationImg from '../assets/images/project_awa_decoration_1794519609460.webp';
import pittaSantoriniImg from '../assets/images/project_pitta_santorini_1794644284810.webp';
import naginaGrillImg from '../assets/images/project_nagina_grill_1794644284476.webp';
import prettyAngelImg from '../assets/images/project_pretty_angel_1794644285092.webp';
import cutLabelImg from '../assets/images/project_cut_label_1794644285139.webp';
import solesHeelsImg from '../assets/images/project_soles_heels_millharbour_1796332072546.webp';
import aaAutosImg from '../assets/images/project_aa_autos_1796332073570.webp';
import cobornMotorsImg from '../assets/images/project_coborn_motors_1796332072621.webp';
import wellHeeledImg from '../assets/images/project_well_heeled_1796332073695.webp';
import teamGalaxyImg from '../assets/images/team_galaxy_arena.webp';

/**
 * ============================================================================
 * 🚀 EBAYE PRAISEGOD ESE — PROJECT PORTFOLIO DATA REPOSITORY
 * ============================================================================
 * 
 * 💡 HOW TO ADD A NEW PROJECT:
 * 1. Duplicate one of the project objects below inside the `projectsData` array.
 * 2. Fill in your project details:
 *    - `id`: Unique lowercase slug (e.g. "my-new-app")
 *    - `title`: Project Name (e.g. "Kenuch Solar")
 *    - `subtitle`: Short 1-sentence descriptor
 *    - `category`: 'Web Development' | 'Robotics & Hardware' | 'Digital Branding'
 *    - `description`: 2-3 sentence overview of what was built and why
 *    - `longDescription`: Detailed technical breakdown shown inside the details modal
 *    - `image`: URL, imported image variable, or path in `public/assets/...` (e.g., "/assets/your-image.jpg")
 *    - `tags`: Key technologies or tools used (e.g., ["React", "Python", "Sensors"])
 *    - `features`: Bullet points highlighting what the project does
 *    - `link`: Optional live preview URL (clicking opens client's live website)
 *    - `year`: Year completed (e.g., "2026")
 *    - `featured`: Set to `true` to highlight prominently
 * 
 * 📝 TEMPLATE TO COPY & PASTE:
 * {
 *   id: "new-project-slug",
 *   title: "Project Name",
 *   subtitle: "Quick summary of the project",
 *   category: "Web Development", // or 'Robotics & Hardware' | 'Digital Branding'
 *   description: "Overview of what you accomplished in this project.",
 *   longDescription: "Deep dive into problem solved, architecture, and results.",
 *   image: "/assets/your-image.jpg",
 *   tags: ["React", "Tailwind CSS", "TypeScript"],
 *   features: ["Feature 1", "Feature 2", "Feature 3"],
 *   link: "https://your-live-link.com",
 *   client: "Client or Organization Name",
 *   year: "2026",
 *   featured: true,
 * },
 * ============================================================================
 */

export const projectsData: Project[] = [
  {
    id: "soles-and-heels-millharbour",
    title: "Soles & Heels Millharbour",
    subtitle: "Master Cobblers, Watchmakers, Leather Restorers & Key Cutting — London E14",
    category: "Digital Branding",
    description: "A refined craft and local-service web platform for 5.0-star rated master cobblers and watchmakers at 44 Millharbour, Canary Wharf (London E14 9DJ)—highlighting Vibram sole replacements, luxury bag restoration, watch servicing, and WhatsApp drop-off bookings.",
    longDescription: "Built for Soles & Heels Millharbour near Canary Wharf, this editorial-grade service site pairs a warm stone (#EDECE8), deep navy (#13233A), and burgundy (#7B232D) palette with Cormorant Garamond, Plus Jakarta Sans, and JetBrains Mono typography. Visitors can explore specialist craft services and book drop-offs or enquire directly via WhatsApp.",
    image: solesHeelsImg,
    tags: ["Digital Branding", "Cormorant Garamond", "WhatsApp Booking", "Local Service UI", "React"],
    features: [
      "Specialist breakdown for shoe & heel repairs, Vibram soles, and luxury bag restoration",
      "Watch repair & precision key cutting service guides tailored for Canary Wharf professionals",
      "Direct WhatsApp enquiry and drop-off booking conversion flow",
      "Editorial serif and monospace visual hierarchy with high-priority hero media preloading"
    ],
    link: "https://soles-and-heels-millharbour.vercel.app/",
    client: "Soles & Heels Millharbour (London E14)",
    year: "2026",
    featured: true,
    highlights: "Tailored for a 5.0-star rated Canary Wharf craft workshop with WhatsApp booking."
  },
  {
    id: "aa-autos-elite",
    title: "AA Autos",
    subtitle: "Precision Auto Repairs, Servicing & Dealer-Level Diagnostics — London E3",
    category: "Web Development",
    description: "An authoritative dark-themed automotive workshop website for 5.0-star rated AA Autos at 410 St Paul's Way, Mile End (London E3 4AG), spotlighting mechanical servicing, dealer-level vehicle diagnostics, and general maintenance.",
    longDescription: "Engineered for AA Autos in Mile End, London E3, the interface uses a high-contrast obsidian (#0B0C0E) and crisp metallic off-white (#F4F5F7) palette paired with amber accents, Archivo display headers, and DM Sans body copy. Built to convert local motorists quickly with transparent service scopes and fast workshop contact.",
    image: aaAutosImg,
    tags: ["React", "Archivo Typography", "Automotive UI", "Dark Mode Architecture", "Responsive Web"],
    features: [
      "Clear breakdown of dealer-level diagnostics, mechanical servicing, and general repairs",
      "High-contrast obsidian and amber workshop design language built for legibility",
      "Mile End (London E3 4AG) location targeting and rapid customer inquiry paths",
      "Preloaded workshop bay imagery for fast initial hero rendering"
    ],
    link: "https://aa-autos-elite.vercel.app",
    client: "AA Autos (London E3)",
    year: "2026",
    featured: true,
    highlights: "5.0-star rated Mile End garage web presence built with precision dark industrial styling."
  },
  {
    id: "coborn-motors",
    title: "Coborn Motors",
    subtitle: "Independent Auto Repairs, Diagnostics & Pre-MOT Checks — Bow, London E3",
    category: "Web Development",
    description: "A clean, trust-centered automotive service website for Coborn Motors at 57 Coborn Road, Bow (London E3 2DB)—highlighting independent mechanical diagnostics, scheduled vehicle servicing, pre-MOT checks, and a 4.8-star rating across 32 Google reviews.",
    longDescription: "Designed to give East London drivers immediate confidence, Coborn Motors pairs a crisp slate-white (#F8FAFC) canvas, deep navy ink (#0F172A), and cobalt blue (#1D4ED8) accents with Archivo and Plus Jakarta Sans typography. The site emphasizes transparent pre-MOT preparation, scheduled maintenance, and verified customer trust.",
    image: cobornMotorsImg,
    tags: ["React", "Automotive Servicing", "Trust & Reviews", "Clean UI", "Responsive Design"],
    features: [
      "Showcases mechanical diagnostics, scheduled servicing, and comprehensive pre-MOT checks",
      "Highlights 4.8-star reputation across 32 verified Google reviews",
      "Crisp light-mode visual system in deep slate and cobalt blue for clear service scanning",
      "Bow, London E3 2DB location details and streamlined driver booking flows"
    ],
    link: "https://coborn-motors.vercel.app",
    client: "Coborn Motors (Bow, London E3)",
    year: "2026",
    featured: true,
    highlights: "Built around a 4.8-star local garage reputation with clear pre-MOT & diagnostic scopes."
  },
  {
    id: "well-heeled",
    title: "Well Heeled",
    subtitle: "Traditional Shoe Repairs, Goodyear-Welted Restoration & Engraving — Bethnal Green",
    category: "Digital Branding",
    description: "A heritage craft website for Well Heeled at 443 Bethnal Green Road (London E2 9QH), showcasing traditional shoe repairs, Goodyear-welted footwear restoration, precision key cutting, and engraving backed by 4.8 stars across 186 Google reviews.",
    longDescription: "Crafted in an espresso-dark (#12100E) and warm cream (#FAF9F6) palette with burnished gold (#C59348) highlights and Fraunces serif typography, the Well Heeled platform honors traditional London cobbling. It brings 186+ customer reviews, artisan boot restoration, key cutting, and direct phone contact (020 7739 3608) into a refined digital experience.",
    image: wellHeeledImg,
    tags: ["Digital Branding", "Fraunces Serif", "Heritage Craft", "Local SEO", "Artisanal UI"],
    features: [
      "Dedicated showcase for Goodyear-welted footwear restoration and traditional shoe repairs",
      "Covers precision key cutting, leather restoration, and bespoke engraving services",
      "Showcases 4.8-star social proof across 186 Google reviews in Bethnal Green",
      "Warm espresso-and-gold editorial design with direct click-to-call (020 7739 3608)"
    ],
    link: "https://well-heeled-omega.vercel.app/",
    client: "Well Heeled (Bethnal Green, London E2)",
    year: "2026",
    featured: true,
    highlights: "Heritage craft digital storefront showcasing 186+ verified Google reviews."
  },
  {
    id: "pitta-santorini",
    title: "Pitta Santorini",
    subtitle: "Authentic Greek Street Food & Deliveroo Ordering Web Experience",
    category: "Web Development",
    description: "A vibrant, modern restaurant website for Pitta Santorini at 72 Longbridge Road, Barking (UK), showcasing freshly grilled Greek gyros, pitta wraps, portion boxes, and Freddo coffee with direct Deliveroo and in-store collection flows.",
    longDescription: "Built for Pitta Santorini in the heart of Barking (IG11 8SF), this responsive hospitality site pairs a clean Aegean blue (#0F4C81) and white visual system with Fraunces editorial typography. It features Schema.org Restaurant structured data for local Google search visibility, live opening hours, geo-coordinates, and seamless order-ahead links to Deliveroo.",
    image: pittaSantoriniImg,
    tags: ["React", "Restaurant SEO", "Schema.org JSON-LD", "Deliveroo Flow", "Hospitality UI"],
    features: [
      "Full menu showcase for Greek gyros, pitta wraps, portion boxes, and Freddo coffee",
      "Direct Deliveroo integration alongside in-store collection details",
      "Local SEO Schema.org Restaurant markup with Barking IG11 address & hours",
      "Crisp Mediterranean cobalt-and-white design using Fraunces & Plus Jakarta Sans"
    ],
    link: "https://pitta-santorini.vercel.app",
    client: "Pitta Santorini (Barking, UK)",
    year: "2026",
    featured: true,
    highlights: "Live hospitality site engineered with local Schema.org SEO and online ordering."
  },
  {
    id: "nagina-grill",
    title: "Nagina Grill & Restaurant",
    subtitle: "Pakistani & Desi Charcoal Grill Showcase with Interactive Location",
    category: "Web Development",
    description: "An atmospheric dark-themed restaurant website for Nagina Grill & Restaurant at 93 Longbridge Road, Barking, highlighting authentic Pakistani charcoal grills, traditional karahi dishes, and weekend specials like Halwa Puri, Nihari, Paya, and Haleem.",
    longDescription: "Crafted in a rich charcoal-and-crimson palette (#120B0B & #9B1B20) with Cormorant Garamond editorial headings, the Nagina Grill & Restaurant web platform brings traditional Desi culinary heritage online. It includes smooth motion animations, interactive map integration, direct click-to-call reservations (+44 20 8594 8153), and Schema.org structured restaurant data.",
    image: naginaGrillImg,
    tags: ["React", "Motion Animations", "Maps Integration", "Local SEO", "Hospitality Web"],
    features: [
      "Spotlight on charcoal grills, karahi, and Sunday/weekend Halwa Puri & Nihari specials",
      "Rich dark burgundy & warm ivory editorial visual language",
      "Interactive location mapping and direct click-to-call booking link",
      "Structured Schema.org dining metadata for Mon–Sun opening hours"
    ],
    link: "https://nagina-grill-restaurant.vercel.app",
    client: "Nagina Grill & Restaurant (Barking, UK)",
    year: "2026",
    featured: true,
    highlights: "Full-featured culinary showcase with interactive maps and motion choreography."
  },
  {
    id: "pretty-angel-boutique",
    title: "PrettyAngel's Boutique",
    subtitle: "Luxury Women's Occasion-Wear Digital Storefront",
    category: "Digital Branding",
    description: "An elegant digital showcase for PrettyAngel's Boutique at Unit 23/24, Vicarage Field Shopping Centre, Barking—celebrating over 10 years of styling women for weddings, celebrations, and milestone events.",
    longDescription: "Designed to mirror the sophistication of an established occasion-wear boutique, the PrettyAngel's Boutique website pairs Cormorant Garamond serif typography with refined layout spacing. Visitors can browse curated collections across dresses, skirts, women's suits, shoes, and bags while connecting directly with the Barking boutique.",
    image: prettyAngelImg,
    tags: ["Digital Branding", "Fashion Retail", "Editorial UI", "Responsive Design", "Boutique Web"],
    features: [
      "Curated showcase of women's occasion dresses, skirts, suits, shoes, and handbags",
      "Highlights 10+ years of styling heritage for weddings and milestone events",
      "Refined serif & sans-serif typographic pairing tailored for luxury fashion",
      "Clear Vicarage Field Shopping Centre store locator and contact details"
    ],
    link: "https://pretty-angel.vercel.app",
    client: "PrettyAngel's Boutique (Barking, UK)",
    year: "2026",
    featured: true,
    highlights: "Elevated 10+ years of boutique styling heritage into a refined online presence."
  },
  {
    id: "cut-label",
    title: "Cut Label",
    subtitle: "High-Contrast Fashion Outlet Digital Platform (Up to 75% Off RRP)",
    category: "Web Development",
    description: "A bold, fast-loading retail website for Cut Label fashion outlet at Unit 22, Vicarage Field Shopping Centre, Barking—presenting genuine ex-high-street women's, men's, and children's fashion at up to 75% off RRP.",
    longDescription: "Cut Label needed an energetic, high-contrast digital storefront that communicates genuine high-street value without clutter. Built with warm stone (#FAF9F6), deep ink (#141414), and crimson accents (#B91C1C) alongside Bricolage Grotesque and JetBrains Mono typography, the site highlights daily 7-day opening hours and surplus fashion drops.",
    image: cutLabelImg,
    tags: ["Retail Storefront", "Bricolage Grotesque", "Responsive UI", "Fashion Outlet", "React"],
    features: [
      "Departmental showcase covering women's, men's, and children's ex-high-street fashion",
      "Clear value messaging highlighting up to 75% savings off RRP",
      "Crisp editorial typography combining Bricolage Grotesque & JetBrains Mono",
      "Open-7-days store guide for Unit 22, Vicarage Field Shopping Centre"
    ],
    link: "https://cut-label-6hye.vercel.app",
    client: "Cut Label Barking (UK)",
    year: "2026",
    featured: true,
    highlights: "High-contrast retail outlet web experience built for rapid shopper browsing."
  },
  {
    id: "kenuch-solar",
    title: "Kenuch Solar",
    subtitle: "Digital Branding & Sustainable Energy Web Architecture",
    category: "Digital Branding",
    description: "A comprehensive digital branding and responsive website project engineered for Kenuch Solar installation business, focused on establishing digital market presence and driving residential and commercial conversions.",
    longDescription: "Kenuch Solar needed to build trust with homeowners and commercial property managers looking to transition to green energy. Ebaye led the digital branding, typography hierarchy, visual assets, and website engineering. The interface features clear cost-saving guides, panel efficiency comparisons, customer reviews, and direct calls-to-action.",
    image: kenuchSolarImg,
    tags: ["Digital Branding", "Web Development", "UI/UX Architecture", "SEO Strategy", "Clean Energy"],
    features: [
      "Custom brand identity design tailored to renewable energy and trust",
      "Solar ROI estimation guide helping clients calculate energy savings",
      "Lead capture pipeline tailored for high conversion rates",
      "Cross-browser tested with zero latency and smooth micro-interactions",
      "Interactive installation project gallery with high-resolution imagery"
    ],
    link: "https://kenuchenergy.vercel.app",
    client: "Kenuch Solar Systems Ltd.",
    year: "2026",
    featured: true,
    highlights: "Established the company's live digital customer acquisition platform."
  },
  {
    id: "awa-decoration",
    title: "Awa Decoration",
    subtitle: "First Commercial Web Project — Upgraded Event & Interior Styling Platform",
    category: "Web Development",
    description: "My very first commercial web development project, built for an event styling and interior decoration brand—later upgraded with cleaner visual architecture, responsive layouts, and streamlined client booking flows.",
    longDescription: "Awa Decoration marks an important milestone as my first real-world website build. Starting from initial HTML/CSS fundamentals, I later revisited and upgraded the experience to improve visual elegance, mobile responsiveness, service clarity, and direct client inquiries—demonstrating continuous improvement and iteration in practice.",
    image: awaDecorationImg,
    tags: ["HTML & CSS", "JavaScript", "Web Upgrade", "Responsive Design", "UI Polish"],
    features: [
      "First production website deployed live, later upgraded for modern responsiveness",
      "Showcases event styling, floral decor, and bespoke interior setups",
      "Clean service navigation and mobile-friendly layout across screen sizes",
      "Refined typography and visual hierarchy during the site upgrade"
    ],
    link: "https://awadecoration.vercel.app",
    client: "Awa Decoration",
    year: "2025 – 2026",
    featured: true,
    highlights: "First live website build, later upgraded with improved UI and responsive polish."
  },
  {
    id: "gidel-robotics",
    title: "GIDEL – Robotics Project",
    subtitle: "Autonomous Precision Manipulator & Smart Sensor Integration",
    category: "Robotics & Hardware",
    description: "An advanced robotics innovation project demonstrating multidisciplinary engineering, custom aluminum structural chassis, microcontroller firmware, and creative problem-solving.",
    longDescription: "The GIDEL project represents an in-depth exploration into automated robotic actuation and sensor-driven feedback systems. Ebaye tackled hardware design, wiring architecture, motor servo calibration, and embedded logic to create a functional prototype capable of precision movement and telemetry acquisition under varying workspace constraints.",
    image: teamGalaxyImg,
    tags: ["Robotics", "Embedded Firmware", "Hardware Prototyping", "Sensor Integration", "Python"],
    features: [
      "Custom multi-axis robotic arm with articulated gripper mechanism",
      "Sensor feedback loop for real-time positional calibration",
      "Microcontroller-driven motor drivers with low latency response",
      "Structured chassis engineering balancing payload capacity and weight",
      "Testing harness with real-time diagnostic output logging"
    ],
    client: "Engineering Innovation Lab",
    year: "2026",
    featured: true,
    highlights: "Demonstrated accurate repeatable robotic positioning within 2mm tolerance."
  },
  {
    id: "team-galaxy-robotics",
    title: "Team Galaxy – Robotics",
    subtitle: "International Robotics Championship Competitor & Innovation Team",
    category: "Robotics & Hardware",
    description: "Competitive robotics engagement representing Team Galaxy in national and international youth robotics tournaments (FIRST Tech Challenge / Coding Age platform), building tournament robots and solving intense arena challenges.",
    longDescription: "As an active member of Team Galaxy, Ebaye participated in high-stakes robotics competitions that required rapid mechanical iteration, strategic match planning, real-time pit maintenance, and collaborative engineering. Representing the team in competitive robotics arenas demonstrated technical dexterity, calm problem-solving under clock pressure, and deep team cohesion.",
    image: teamGalaxyImg,
    tags: ["Competitive Robotics", "FIRST / Coding Age", "Team Leadership", "Rapid Prototyping", "Systems Engineering"],
    features: [
      "Represented Team Galaxy in international competitive robotics circuits",
      "On-field tactical strategy, autonomous programming, and manual driver control",
      "Collaborative teamwork alongside passionate student engineers",
      "Rapid pit debugging and hardware repair between tournament matches",
      "Showcased robotics engineering to judges and global audiences"
    ],
    client: "Team Galaxy / International Robotics Competition",
    year: "2026",
    featured: true,
    highlights: "Successfully cleared qualification rounds and advanced to tournament finals."
  }

  /* 
   * ⬇️ ADD YOUR NEXT PROJECT BELOW THIS LINE! ⬇️
   * Simply uncomment or paste your new project object here:
   * 
   * ,{
   *   id: "next-project-title",
   *   title: "Next Project Title",
   *   subtitle: "Short description of project",
   *   category: "Web Development",
   *   description: "Summary of project...",
   *   image: "/assets/...",
   *   tags: ["React", "TypeScript", "Tailwind"],
   *   features: ["Key feature 1", "Key feature 2"],
   *   link: "https://...",
   *   year: "2026",
   *   featured: true
   * }
   */
];
