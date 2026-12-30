// src/data/academyData.js
export const MANIFESTO_LINES = [
  "Real. Professional. International... Always!",
  "Secunderabad's Premier Stage & Studio Collective.",
];

export const MEGA_MENU_STYLES = [
  { name: "Hip-Hop", tag: "Groove & Cypher", filter: "Hip-Hop" },
  { name: "Contemporary", tag: "Floorwork & Flow", filter: "Contemporary" },
  { name: "Sangeet & Folk", tag: "Wedding & Stage", filter: "Sangeet & Folk" },
  { name: "Heels & Commercial", tag: "Camera & Precision", filter: "Heels & Commercial" },
];

export const MEGA_MENU_COURSES = [
  { name: "Absolute Beginners", meta: "Zero experience needed" },
  { name: "Crew Intensive", meta: "Audition & stage track" },
  { name: "Weekend Workshops", meta: "Guest choreographers" },
  { name: "Wedding Sangeet Lab", meta: "Custom family medleys" },
  { name: "Reel & Camera Prep", meta: "Monthly studio shoots" },
  { name: "Kids & Teens Batch", meta: "Ages 6–15 · Sat & Sun" },
];

export const IMPACT_STATS = [
  {
    bigWord: "12+",
    headline: "12 Years of Stage Excellence",
    sub: "4,500+ dancers trained across Secunderabad & Hyderabad",
    accent: "from-[#E11D48] to-[#C026D3]",
  },
  {
    bigWord: "350+",
    headline: "350+ Live Shows & Sangeets",
    sub: "Concert backdrops, college fests & luxury wedding productions",
    accent: "from-[#C026D3] to-[#F59E0B]",
  },
  {
    bigWord: "40+",
    headline: "40+ Tollywood & Brand Campaigns",
    sub: "Music videos, ad films & touring ensemble choreography",
    accent: "from-[#F59E0B] to-[#E11D48]",
  },
];

export const DANCE_STYLES = [
  "All",
  "Hip-Hop",
  "Contemporary",
  "Sangeet & Folk",
  "Heels & Commercial",
];

export const WORKSHOPS = [
  {
    id: "ws-1",
    title: "Cypher Foundations & Grooves",
    style: "Hip-Hop",
    level: "Beginner – Open",
    schedule: "Sat & Sun · 5:00 PM",
    duration: "90 mins",
    instructor: "Rohan Nair",
    price: "₹1,200",
    spotsLeft: "4 spots left",
  },
  {
    id: "ws-2",
    title: "Floorwork & Lyrical Flow",
    style: "Contemporary",
    level: "Intermediate",
    schedule: "Wed & Fri · 6:30 PM",
    duration: "75 mins",
    instructor: "Ananya Deshmukh",
    price: "₹1,400",
    spotsLeft: "6 spots left",
  },
  {
    id: "ws-3",
    title: "Secunderabad Wedding Sangeet Lab",
    style: "Sangeet & Folk",
    level: "All Levels",
    schedule: "Thu & Sat · 7:30 PM",
    duration: "90 mins",
    instructor: "Meera Reddy",
    price: "₹1,800",
    spotsLeft: "3 spots left",
  },
  {
    id: "ws-4",
    title: "Stiletto Precision & Choreography",
    style: "Heels & Commercial",
    level: "Intermediate+",
    schedule: "Sun · 6:30 PM",
    duration: "120 mins",
    instructor: "Kavya Rao",
    price: "₹1,600",
    spotsLeft: "5 spots left",
  },
  {
    id: "ws-5",
    title: "Popping, Locking & Musicality",
    style: "Hip-Hop",
    level: "All Levels",
    schedule: "Tue · 6:00 PM",
    duration: "75 mins",
    instructor: "Rohan Nair",
    price: "₹1,100",
    spotsLeft: "8 spots left",
  },
  {
    id: "ws-6",
    title: "Duo & Family Medley Intensive",
    style: "Sangeet & Folk",
    level: "Beginner",
    schedule: "Fri · 8:00 PM",
    duration: "90 mins",
    instructor: "Meera Reddy",
    price: "₹2,200",
    spotsLeft: "2 spots left",
  },
];

export const FEE_TIERS = [
  {
    id: "drop-in",
    name: "Single Pass",
    price: "₹650",
    cadence: "per session",
    badge: "Trial Friendly",
    featured: false,
    perks: [
      "Access to 1 workshop or regular batch",
      "Sprung maple studio floor access",
      "Locker & hydration station included",
    ],
  },
  {
    id: "pulse-monthly",
    name: "Pulse Monthly",
    price: "₹3,800",
    cadence: "per month",
    badge: "Most Popular",
    featured: true,
    perks: [
      "Unlimited classes in 2 dance styles",
      "2 guest weekend workshop credits",
      "Monthly reel shoot & feedback session",
      "Priority showcase casting",
    ],
  },
  {
    id: "crew-pro",
    name: "Crew & Showcase",
    price: "₹6,400",
    cadence: "per month",
    badge: "Stage Track",
    featured: false,
    perks: [
      "All styles + choreography intensives",
      "Private 1-on-1 timing & blocking notes",
      "Custom costume & stage prep guidance",
    ],
  },
];

export const FAQS = [
  {
    q: "Do I need prior dance experience before joining in Secunderabad?",
    a: "Ledu. Most workshops include beginner modifications, and our Sangeet & Folk and Hip-Hop Foundations batches start with posture, rhythm, and isolations.",
  },
  {
    q: "What footwear should I carry for the studio?",
    a: "Clean indoor sneakers for Hip-Hop and Commercial, socks or bare feet for Contemporary, and low-block heels with heel protectors for Heels sessions.",
  },
  {
    q: "Can we book custom choreography for a family sangeet or college fest?",
    a: "Yes. Select your preferred workshop or fee tier to send a WhatsApp inquiry with your event date, member count, and song list.",
  },
  {
    q: "Can I pause or switch my monthly style track?",
    a: "Monthly passes can be switched between styles at the start of any billing cycle, and medical pauses can be requested at the front desk.",
  },
];