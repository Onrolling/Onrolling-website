/* All copy + config for the site lives here so components stay presentational. */

export const BRAND = {
  name: 'Onrolling',
  descriptor: 'a Video Production House',
}

export const NAV_LINKS = [
  { href: '#stories', label: 'Stories' },
  { href: '#services', label: 'Services' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export const SECTION_LABELS = [
  { id: 'hero', label: 'HERO.MOV' },
  { id: 'services', label: 'SERVICES.MOV' },
  { id: 'portfolio', label: 'PORTFOLIO.MOV' },
  { id: 'about', label: 'ABOUT.MOV' },
  { id: 'contact', label: 'CONTACT.MOV' },
]

/* Camera-HUD readout. Static by design — it is set dressing, not telemetry. */
export const CAM_READOUT = ['HD', '24FPS', 'ISO 800', '🔋 92%']

export const HERO_VIDEO =
  'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'

/* The strip deliberately mixes 9:16 and 16:9 so the format range is visible,
   not just described. TODO: swap for real footage — these are Google sample
   clips, all natively 16:9, so the vertical ones are centre-cropped. */
export const REELS = [
  { src: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', kind: 'LAUNCH FILM', title: 'VELOCE', format: 'wide', duration: '01:24' },
  { src: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', kind: 'BEHIND THE SCENES', title: 'RUNWAY', format: 'vertical', duration: '00:28' },
  { src: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', kind: 'PRODUCT DROP', title: 'NOIR', format: 'vertical', duration: '00:15' },
  { src: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4', kind: 'FOUNDER STORY', title: 'ORIGIN', format: 'wide', duration: '02:10' },
  { src: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4', kind: 'BRAND REEL', title: 'MONOCHROME', format: 'vertical', duration: '00:45' },
  { src: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4', kind: 'EVENT RECAP', title: 'LIVE', format: 'wide', duration: '01:02' },
  { src: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4', kind: 'PODCAST CLIP', title: 'EP. 14', format: 'vertical', duration: '00:38' },
  { src: 'https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4', kind: 'CAMPAIGN', title: 'AFTERGLOW', format: 'vertical', duration: '00:22' },
]

export const MARQUEE_ITEMS = [
  'CONTENT STRATEGY',
  'PRE-PRODUCTION',
  'VIDEO PRODUCTION & CINEMATOGRAPHY',
  'VIDEO EDITING',
  'MOTION GRAPHICS',
  'PODCAST PRODUCTION',
]

export const SERVICES = [
  {
    name: 'Content Strategy',
    desc: 'Content with purpose. Results by design.',
    detail:
      "We don't create content just to fill a calendar. We build a content direction around your brand, audience and goals. From platforms and formats to creative themes and publishing cadence, every piece has a reason to exist. The goal is content that doesn't just look good — it works.",
  },
  {
    name: 'Pre-Production',
    desc: 'The idea before the camera rolls.',
    detail:
      "The strongest productions are won before the first frame is shot. We turn ideas into clear concepts through scripting, storyboarding, visual references, locations and detailed shoot planning. Every decision is made with the final story in mind. So when the camera rolls, we're ready to create — not figure things out.",
  },
  {
    name: 'Video Production & Cinematography',
    desc: 'Light, movement, mood — with intent. Big ideas. Properly executed.',
    detail:
      "This is where ideas come to life. From directing and lighting to camera movement, sound and on-set execution, we bring together the people and tools needed to make every frame count. We don't follow a fixed visual formula — we build the look around the story. Because good production isn't about having more gear. It's about knowing what to do with it.",
  },
  {
    name: 'Video Editing',
    desc: 'Where footage becomes a story.',
    detail:
      'The shoot captures the moments. The edit gives them meaning. We shape raw footage through pacing, rhythm, sound design and storytelling to create videos that hold attention from the first frame to the last. Every cut has a purpose, and every second has a job.',
  },
  {
    name: 'Motion Graphics',
    desc: 'Make your brand move.',
    detail:
      "When the story needs more than live action, we bring design into motion. From titles and transitions to animated brand elements, visual effects and graphics, we create visuals that add energy without distracting from the story. Because your brand shouldn't just be seen — it should move.",
  },
  {
    name: 'Podcast Production',
    desc: 'One conversation. Endless content.',
    detail:
      "A podcast shouldn't end when the recording stops. We handle the complete production — multi-camera video, clean audio, editing and platform-ready content. One conversation can become a full episode, Shorts, Reels, clips and social content. One recording. Multiple stories. Weeks of content.",
  },
]

export const REELS_COPY = {
  body:
    'From vertical content built for the scroll to widescreen films built for the big screen, we create for the format your story demands. Every project is shaped around the platform, audience and purpose — not a fixed template. Whether it is a Reel, YouTube film, brand campaign, commercial or corporate story, we make sure the content fits where it needs to live.',
  /* one value per row so the three columns line up on a shared grid */
  meta: [
    { label: 'SHOOT', values: ['VERTICAL', 'HORIZONTAL', 'MULTI-FORMAT'] },
    { label: 'PLATFORMS', values: ['INSTAGRAM', 'YOUTUBE', 'LINKEDIN', 'WEB'] },
    { label: 'DELIVERABLES', values: ['REELS', 'ADS', 'BRAND FILMS', 'CAMPAIGNS'] },
  ],
}

export const TERMINAL_LINES = [
  { prompt: '$ whoami', out: 'ONROLLING — a video production house based in Tamil Nadu, India.' },
  { prompt: '$ cat mission.txt', out: 'We exist because most brand video looks like it was made to fill a slot, not to be watched. We shoot to be remembered — on a feed built to be scrolled past.' },
  { prompt: '$ cat story.txt', out: "Started with one camera, one laptop, and a habit of re-shooting until it felt right. Now we run full sets — but the standard hasn't moved: if it doesn't stop the scroll, it doesn't ship." },
  { prompt: '$ status', out: '● RECORDING — always.' },
]

export const BUDGET_RANGES = [
  '₹25,000 – ₹75,000',
  '₹75,000 – ₹2,00,000',
  '₹2,00,000 – ₹5,00,000',
  '₹5,00,000+',
]

export const SIGN_OFF =
  'ONROLLING — from first idea to final frame, we create stories worth watching.'

export const HOUSE = {
  location: 'Chennai, Tamil Nadu, IN',
  /* NOTE: the domain still reads onrolling.studio. Changing it would point at an
     inbox that may not exist, so it is left alone deliberately — see README. */
  email: 'hello@onrolling.studio',
  phones: [
    { display: '+91 73976 93582', href: '+917397693582' },
    { display: '+91 95975 10598', href: '+919597510598' },
  ],
  socials: [
    { label: 'Instagram', href: '#' },
    { label: 'YouTube', href: '#' },
    { label: 'LinkedIn', href: '#' },
  ],
}
