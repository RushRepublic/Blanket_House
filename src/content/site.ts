import type { StaticImageData } from "next/image";
import { img } from "./images";

// Everything a guest reads on the homepage lives here, so copy can change without touching layout.
// Text in [brackets] is still waiting for confirmed content from Blanket.

export const site = {
  name: "Blanket Hotels & Resorts",
  shortName: "Blanket",
  tagline: "Nature-led stays in Kerala, India",
  // Set NEXT_PUBLIC_SITE_URL in .env once the domain is final.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.your-domain.com",
  whatsapp: "[WhatsApp number]",
  phone: "[Phone number]",
  email: "[Reservations email]",
  address: "[Registered office address]",
  directBenefit: "[direct-booking benefit]",
};

export const nav = [
  { label: "Choose your world", href: "#stays", mega: true },
  { label: "Things to live", href: "#experiences" },
  { label: "Follow the road", href: "#journeys" },
  { label: "Seasons", href: "#destinations" },
  { label: "Field notes", href: "#journal" },
];

export type Stay = {
  slug: string;
  name: string;
  short: string;
  location: string;
  landscape: string;
  line: string;
  rooms: string[];
  highlights: string[];
  image: StaticImageData;
  imageAlt: string;
  gallery: { image: StaticImageData; alt: string; caption: string }[];
  mood: string; // background colour for this resort's chapter
  icon: StaticImageData; // carved-badge landscape icon; clicking it jumps to this chapter
  focus?: string; // object-position for the chapter photo; default is centred
};

export const stays: Stay[] = [
  {
    slug: "blanket-days-thekkady",
    name: "Blanket Days Resort & Spa",
    short: "Blanket Days",
    location: "Thekkady",
    landscape: "Forest & wildlife",
    line: "The quiet one — deep in Thekkady's forest, where mornings start with birdsong and the day asks nothing of you.",
    rooms: ["Blanket Nest", "Blanket Pavillion", "Blanket Elettaria", "Blanket Honeymoon Villa"],
    highlights: ["Hilltop deck", "Infinity pool", "Ayurveda", "Herping tours"],
    image: img.stayDaysExteriorDrone,
    imageAlt: "Drone view of Blanket Days Resort & Spa, its cottages and infinity pool set inside dense forest in Thekkady",
    gallery: [
      { image: img.stayDaysNest, alt: "Thatched Blanket Nest tree house rising above the forest canopy", caption: "Blanket Nest" },
      { image: img.daysNestWalkway, alt: "Wooden walkway leading through the trees to a Blanket Nest", caption: "The walk in" },
      { image: img.daysHoneymoonPool, alt: "Guest relaxing in the private pool of the Honeymoon Villa", caption: "Honeymoon Villa" },
    ],
    mood: "#1d3427",
    icon: img.iconLandscapeForest,
    // This drone shot has the resort low in frame — on a tall mobile card, centred cropping
    // pushed it almost entirely below the visible edge, leaving mostly sky.
    focus: "50% 75%",
  },
  {
    slug: "blanket-riverside-munnar",
    name: "Blanket Riverside Resort & Spa",
    short: "Blanket Riverside",
    location: "Munnar",
    landscape: "River & valley",
    line: "The one with a river at its door — Munnar's tea plantations and bamboo forest just beyond the deck.",
    rooms: ["Riverside Pool Villa", "Riverside Grove Villa", "Garden Cascade Villa"],
    highlights: ["River Babble restaurant", "Riverside deck", "Bamboo rafting", "Tea tasting"],
    image: img.stayRiversideExterior132,
    imageAlt: "Exterior view of Blanket Riverside Resort & Spa on a green hillside above a calm river in Munnar",
    gallery: [
      { image: img.stayRiversideDeck, alt: "Lantern-lit riverside deck at dusk with mist over the valley", caption: "Riverside deck" },
      { image: img.riversidePoolVilla, alt: "Riverside Pool Villa with its private pool above the river", caption: "Pool Villa" },
      { image: img.riversideGroveWindow, alt: "Guest at the window of a Riverside Grove Villa looking over the trees", caption: "Grove Villa" },
    ],
    mood: "#1f3a3a",
    icon: img.iconLandscapeRiver,
  },
  {
    slug: "blanket-hotel-munnar",
    name: "Blanket Hotel & Spa",
    short: "Blanket Munnar",
    location: "Munnar",
    landscape: "Tea hills & waterfall",
    line: "The one wrapped in tea — a waterfall by the window and cloud that never quite lifts.",
    rooms: ["Blanket Presidential Suite", "Blanket Valley Club", "Blanket Camellia", "Honeymoon Pavilion"],
    highlights: ["Fall View restaurant", "Infinity pool", "Ayurveda", "Waterfall views"],
    image: img.stayMunnarEveningView,
    imageAlt: "Evening view of Blanket Hotel & Spa among the tea hills and waterfall in Munnar",
    gallery: [
      { image: img.stayMunnarSuite, alt: "Bath beside a floor-to-ceiling window looking onto the waterfall", caption: "Presidential Suite" },
      { image: img.munnarSuiteBalcony, alt: "Guest on the Presidential Suite balcony above the waterfall", caption: "The balcony" },
      { image: img.munnarFallView, alt: "Fall View restaurant with tables beside the waterfall valley", caption: "Fall View" },
    ],
    mood: "#2a3b3f",
    icon: img.iconLandscapeHills,
  },
];

export const experiences = [
  {
    title: "Nature & wildlife",
    text: "Herping tours after dark, birding at first light and forest walks with naturalists who grew up here.",
    image: img.journalForestBird,
    alt: "Bird perched on a branch in the Thekkady forest",
    focus: "50% 35%", // keep the bird in frame on tall cards
    tags: ["Herping tour", "Nature walk", "Watch tower"],
  },
  {
    title: "Local culture & craft",
    text: "Drape traditional Kerala attire, try your hand at kolam, and enjoy mehendi sessions hosted by local artisans.",
    image: img.expCultureAttire,
    alt: "Host draping a guest in a traditional Kerala kasavu saree",
    tags: ["Kerala attire", "Kolam", "Mehendi"],
  },
  {
    title: "Food & plantations",
    text: "Walk through the cardamom, pepper and coffee plantations with a naturalist, then end with a visit at the wood-fired drying chamber.",
    image: img.expFoodSpiceGarden,
    alt: "Chef gathering spices among cardamom plants in the resort garden",
    tags: ["Spice plantation walk", "Tea tasting", "Cooking demonstration"],
  },
  {
    title: "Wellness & slow living",
    text: "Ayurveda on the hillside, yoga on the deck, and long, unhurried hours outdoors.",
    image: img.expWellnessAyurveda,
    alt: "Ayurveda therapist preparing a guest for a treatment with misty hills behind",
    tags: ["Ayurveda", "Yoga", "Picnic"],
  },
  {
    title: "Adventure & play",
    text: "Rope walks through the canopy, archery, cycling, bamboo rafting and jeep safaris into the high ranges.",
    image: img.expAdventureRopeCanopy,
    alt: "Guest on a rope activity through the forest canopy at Blanket Days",
    tags: ["Rope activities", "Archery", "Bamboo rafting", "Jeep safari"],
  },
];

// Draft seasonal copy for the high ranges; confirm with the destination team.
export const seasons = [
  {
    id: "winter",
    name: "Cool & clear",
    months: [12, 1, 2],
    image: img.seasonWinter,
    alt: "Morning mist lifting off the river valley at Blanket Riverside",
    summary: "Crisp mornings, clear views and cool nights by the fire. The best season for long walks and wide valley views.",
    thekkady: "Dry forest trails and easy birding. Mornings are cool enough for a jacket.",
    munnar: "Tea hills at their sharpest, with mist in the valleys at dawn.",
  },
  {
    id: "summer",
    name: "Warm & golden",
    months: [3, 4, 5],
    image: img.seasonSummer,
    alt: "Family picnic on a green hilltop overlooking the Thekkady valley",
    summary: "Warm days in the plains, gentler in the hills. Wildlife gathers near water and evenings are long and golden.",
    thekkady: "Wildlife comes to the water. Early forest walks are at their most rewarding.",
    munnar: "Pleasant days among the plantations, a cool escape from the coast.",
  },
  {
    id: "monsoon",
    name: "Monsoon",
    months: [6, 7, 8, 9],
    image: img.seasonMonsoon,
    alt: "Couple under an umbrella at the infinity pool, wrapped in monsoon cloud",
    summary: "The Western Ghats turn deepest green. Rain on the roof, cloud through the trees and waterfalls at full strength.",
    thekkady: "The forest is at its most alive. Night herping tours find frogs everywhere.",
    munnar: "Waterfalls in full flow and the hotel wrapped in cloud. Ayurveda season.",
  },
  {
    id: "post-monsoon",
    name: "After the rains",
    months: [10, 11],
    image: img.seasonWinter,
    alt: "River valley after the rains with mist over the hills",
    summary: "Washed-clean air, full rivers and green everywhere. Quieter roads before the winter season begins.",
    thekkady: "Lush trails and active birdlife as the forest settles after the rains.",
    munnar: "Rivers and falls still full, with clearer skies arriving.",
  },
];

export const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// One photo per month (index 0 = Jan) for the season guide's background, so every tab shows a
// different image even where several months share the same season's written copy.
export const monthImages: { image: typeof img.seasonWinter; alt: string }[] = [
  { image: img.seasonWinter, alt: "Morning mist lifting off the river valley at Blanket Riverside" },
  { image: img.landHills, alt: "Clear winter light over the tea hills of Munnar" },
  { image: img.introCoffeeBlossom, alt: "Coffee blossom opening on the plantation in early spring" },
  { image: img.seasonSummer, alt: "Family picnic on a green hilltop overlooking the Thekkady valley" },
  { image: img.mOutdoorGames, alt: "Guests playing outdoor games on the lawn in the warm evening light" },
  { image: img.landRiver, alt: "The river running full through the forest as the monsoon begins" },
  { image: img.mPoolRain, alt: "Rain falling over the pool during the Kerala monsoon" },
  { image: img.mDeckMist, alt: "Deck wrapped in monsoon mist over the forest canopy" },
  { image: img.journalMonsoonGarden, alt: "Garden paths soaked green at the height of the monsoon" },
  { image: img.landForest, alt: "Forest canopy washed clean as the monsoon eases" },
  { image: img.journeyTeaValley, alt: "Tea valley under clearing skies in late autumn" },
  { image: img.stayMunnarClouds, alt: "Blanket Hotel rising out of low cloud on a forested slope in Munnar" },
];

export const journey = {
  title: "Hills to forest",
  subtitle: "Munnar to Thekkady",
  // `at` is where the stop sits along the road (0 = start, 1 = end).
  stops: [
    { label: "Blanket Riverside", place: "Munnar", detail: "Bamboo rafting and tea tasting", at: 0, side: "right", image: img.stayRiversideAerial, alt: "Blanket Riverside villas above the river" },
    { label: "Blanket Hotel & Spa", place: "Munnar", detail: "Waterfall views and Ayurveda", at: 0.24, side: "right", image: img.stayMunnarClouds, alt: "Blanket Hotel rising out of the cloud" },
    { label: "The drive south", place: "On the road", detail: "Spice estates and forest roads", at: 0.6, side: "left", image: img.expFoodSpiceGarden, alt: "Cardamom plants in a spice garden" },
    { label: "Blanket Days", place: "Thekkady", detail: "Herping tour and spice walk", at: 1, side: "left", image: img.stayDaysAerial, alt: "Blanket Days among the forest trees in Thekkady" },
  ],
  // Small landscape names written along the road.
  landmarks: [
    { text: "Tea estates", at: 0.11, side: "right" },
    { text: "Cardamom hills", at: 0.44, side: "left" },
    { text: "Periyar forest", at: 0.84, side: "right" },
  ],
  image: img.journeyTeaValley,
  alt: "Tea gardens folding down a valley towards the waterfall in Munnar",
};

export const landscapes = [
  { word: "Forest", place: "Thekkady", stay: "Blanket Days", image: img.landForest, alt: "Blanket Nest tree house in the forest canopy with the Thekkady hills beyond" },
  { word: "River", place: "Munnar", stay: "Blanket Riverside", image: img.landRiver, alt: "River running over rocks below the villas of Blanket Riverside" },
  { word: "Hills", place: "Munnar", stay: "Blanket Hotel & Spa", image: img.landHills, alt: "Waterfall cutting through tea-covered hills in Munnar" },
];

// The photo wall: four columns that drift at different speeds.
export const moments = [
  [
    { image: img.mDeckMist, alt: "Guest on the hilltop deck as mist rises from the valley" },
    { image: img.mKeralaCurry, alt: "Kerala curry served with whole spices" },
    { image: img.mHorseRide, alt: "Horse ride along the garden path beside the river" },
    { image: img.mOvenPizza, alt: "Chef sliding a pizza from the wood-fired oven as a guest watches" },
    { image: img.mCandleGazebo, alt: "Candlelit dinner in a forest gazebo at night" },
  ],
  [
    { image: img.mPicnicMist, alt: "Family picnic on the hillside in the mist" },
    { image: img.mPoolSplash, alt: "Guests splashing in the infinity pool" },
    { image: img.mMehendi, alt: "Mehendi being drawn on a guest's hand" },
    { image: img.mOutdoorGames, alt: "Guests playing badminton on the lawn" },
  ],
  [
    { image: img.mYoga, alt: "Morning yoga on the deck above the valley" },
    { image: img.mTeaTasting, alt: "Tea tasting with a local host" },
    { image: img.mViewpointUmbrella, alt: "Couple at a viewpoint over the valley, sheltering under an umbrella" },
    { image: img.mPoolRain, alt: "Couple under an umbrella at the pool in the monsoon cloud" },
    { image: img.mParradice, alt: "Guest at the thatched Parradice bar in the garden" },
  ],
  [
    { image: img.mDeckCouple, alt: "Couple sharing breakfast on the hilltop deck" },
    { image: img.mMocktails, alt: "Coloured mocktails on a table by the window" },
    { image: img.mPoolVillaView, alt: "Guest at the pool villa window looking over the river" },
    { image: img.mCandleDeck, alt: "Couple at a candlelit table on the pool deck" },
    { image: img.mPavillionBath, alt: "Bath beside a large window in the Blanket Pavillion" },
  ],
];

export const offers = [
  { title: "Best available rate", text: "When our direct-booking promise is confirmed, its full terms will appear here." },
  { title: "A welcome from the landscape", text: "Direct-booking experiences and inclusions will be shown here once confirmed." },
  { title: "Room to change your plans", text: "Clear change and cancellation terms will accompany every available rate." },
];

export const journal = [
  {
    category: "History",
    title: "The story of Munnar's tea hills",
    image: img.journalTeaHills,
    alt: "Tea estates folding across the hills of Munnar",
    thumb: img.journalTeaHillsThumb,
    thumbAlt: "Blanket Hotel perched on the ridge above a waterfall, wrapped in cloud and tea gardens",
  },
  {
    category: "Wildlife",
    title: "Living beside the forest in Thekkady",
    image: img.journalForestBird,
    alt: "Bird perched on a branch in the Thekkady forest",
    thumb: img.journalForestThumb,
    thumbAlt: "Tree frog spotted on a night herping tour in Thekkady",
  },
  {
    category: "Seasons",
    title: "A guide to the seasons of the Western Ghats",
    image: img.journalMonsoonGarden,
    alt: "Lamp-lit garden path disappearing into monsoon mist",
    thumb: img.journalSeasonsThumb,
    thumbAlt: "Lamp-lit villas above the river weir at dusk in Munnar",
  },
];

export const commitments = [
  { value: "[12]", label: "Nature and conservation measure" },
  { value: "[12]", label: "Community and CSR measure" },
  { value: "[12]", label: "Local sourcing measure" },
];

export const footerColumns = [
  { title: "Stays", links: stays.map((s) => ({ label: s.short, href: "#stays" })) },
  { title: "Explore", links: nav.slice(1, 6).map(({ label, href }) => ({ label, href })) },
  {
    title: "Blanket",
    links: ["Our story", "Responsible Blanket", "Press", "Careers", "Travel partners", "Contact"].map((label) => ({ label, href: label === "Responsible Blanket" ? "#responsible" : "#plan" })),
  },
  { title: "Follow", links: ["Instagram", "Facebook", "YouTube", "LinkedIn"].map((label) => ({ label, href: "#" })) },
];
