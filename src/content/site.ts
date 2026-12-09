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

// Original month-by-month copy informed by the destination team's Munnar guide.
// Event dates, flowering windows and access conditions can vary each year.
export const seasons = [
  {
    id: "january",
    name: "Winter mist",
    months: [1],
    image: img.seasonWinter,
    alt: "Morning mist lifting off the river valley at Blanket Riverside",
    title: "What is Munnar like in January?",
    summary: "January brings cool mornings, bright mountain views and mist resting low over Munnar's tea gardens. Frost can appear in higher areas during colder spells, while clear days invite unhurried sightseeing.",
    highlights: "Look for winter light at Top Station, Mattupetty and Devikulam, then explore the fruit farms of Kanthalloor or Marayoor's sugarcane and jaggery traditions.",
    experience: "Begin with a sunrise or guided tea-estate walk. Pongal celebrations in plantation communities may add harvest rituals, kolam designs and a warm sense of local life.",
  },
  {
    id: "february",
    name: "First blossoms",
    months: [2],
    image: img.landHills,
    alt: "Clear winter light over the tea hills of Munnar",
    title: "Why visit Munnar in February?",
    summary: "February pairs sunny days with cool mornings, making it one of Munnar's easiest months for sightseeing, cycling and outdoor exploration. Early seasonal colour begins to return to the hills.",
    highlights: "Jacaranda may start flowering around Pallivasal, Gap Road and Chinnakanal, while Kanthalloor's orchards and Vattavada's vegetable farms reveal another side of the high ranges.",
    experience: "Plan a guided trek, a tea tasting or an early birdwatching walk. Flowering dates and the Eravikulam National Park closure vary, so check current local updates before setting out.",
  },
  {
    id: "march",
    name: "Jacaranda season",
    months: [3],
    image: img.introCoffeeBlossom,
    alt: "Seasonal blossom opening in the high ranges",
    title: "What makes March special in Munnar?",
    summary: "March shifts gently towards summer, with warmer afternoons, pleasant mornings and long views across the plantations. Blue-violet jacaranda and golden silver-oak flowers can brighten selected tea-country roads.",
    highlights: "Lockhart Gap, Top Station and the routes around Chinnakanal are rewarding for scenery, while the Tea Museum gives useful context to Munnar's plantation history.",
    experience: "Choose a permitted trek, a cycling route or a dawn photography outing. March is especially suited to travellers who want active days before the summer holiday rush.",
  },
  {
    id: "april",
    name: "Vishu gold",
    months: [4],
    image: img.seasonSummer,
    alt: "Green hills in the warm light of early summer",
    title: "Is April a good time to visit Munnar?",
    summary: "Yes. April offers a cooler highland escape from Kerala's plains, with comfortable mornings, green tea slopes and occasional afternoon showers. Vishu brings the gold of kanikonna blossoms to the season.",
    highlights: "Combine Mattupetty and Kundala with Munnar's churches, gardens and tea heritage. Eravikulam National Park may reopen after its conservation closure, subject to official notice.",
    experience: "Enjoy scenic drives, garden walks and plantation visits, with a light rain layer close at hand. Vishu, Easter and Tamil New Year can bring meaningful cultural moments.",
  },
  {
    id: "may",
    name: "Garden season",
    months: [5],
    image: img.mOutdoorGames,
    alt: "Guests enjoying the fresh highland air in Munnar",
    title: "What can you experience in Munnar in May?",
    summary: "May is a lively summer-holiday month in Munnar. The hills remain greener and gentler than the plains, gardens are colourful, and the first pre-monsoon showers freshen the tea country.",
    highlights: "Visit the Government Botanical Garden, Blossom Park, Mattupetty and Top Station. The annual Munnar Flower Show is often held in May, although dates change each year.",
    experience: "Pair flower displays with a tea-factory visit, tasting session or family farm outing. Outdoor plans are best kept flexible as brief showers become more likely later in the month.",
  },
  {
    id: "june",
    name: "Waterfall season",
    months: [6],
    image: img.landRiver,
    alt: "A forest river running full as the monsoon begins",
    title: "What is Munnar's monsoon like in June?",
    summary: "June transforms Munnar into a landscape of rain, moving cloud and vivid green. Rivers rise, waterfalls gather strength and the high ranges become quieter after the summer season.",
    highlights: "Attukad, Lakkam and Nyayamakad waterfalls can be dramatic from approved viewpoints. Access may change quickly during heavy rain, so local safety guidance always comes first.",
    experience: "Slow down for misty views, tea-estate stories, Ayurveda and naturalist-led walks when conditions permit. Monsoon herping can reveal frogs, orchids, balsams and the smaller life of the shola forest.",
  },
  {
    id: "july",
    name: "Deep monsoon",
    months: [7],
    image: img.mPoolRain,
    alt: "Rain falling over the pool during Munnar's deep monsoon",
    title: "Is Munnar worth visiting in July?",
    summary: "July is for travellers who enjoy rain, mist and a quieter pace. Frequent showers deepen the colour of the plantations, fill forest streams and soften the mountains into layers of cloud.",
    highlights: "Pallivasal's tea gardens, Attukad's waterfall landscape and the farms around Kanthalloor are atmospheric, provided roads and viewing areas remain safe.",
    experience: "This is a natural season for Ayurvedic wellness, warm local food and watching the weather from a sheltered view. Guided nature outings may reveal orchids, cobra lilies, ferns and active amphibians.",
  },
  {
    id: "august",
    name: "Onam green",
    months: [8],
    image: img.mDeckMist,
    alt: "A forest deck wrapped in monsoon mist",
    title: "Why travel to Munnar in August?",
    summary: "August mixes green mountain scenery with moments of sun, rain and drifting mist. Onam adds flower carpets, festive meals and cultural celebrations to the highland experience.",
    highlights: "Explore Mattupetty, Kundala, Vattavada and Kanthalloor for lakes, farms and orchard landscapes. Neelakurinji appears only in officially announced flowering years—not every August.",
    experience: "Join an Onam celebration, taste a traditional sadya or visit a working farm. Nature walks and kurinji viewing should follow current weather, access and conservation guidance.",
  },
  {
    id: "september",
    name: "After the rains",
    months: [9],
    image: img.journalMonsoonGarden,
    alt: "Munnar's gardens and forests glowing green after the rains",
    title: "What is Munnar like in September?",
    summary: "September keeps the monsoon's rich green colour while gradually bringing clearer views. Waterfalls still flow strongly, the air feels freshly washed and outdoor possibilities begin to widen.",
    highlights: "Top Station, Mattupetty, Marayoor, Vattavada and Kanthalloor combine mountain scenery with farms, fruit, vegetables and high-range heritage.",
    experience: "Choose waterfall photography, a farm visit or a guided trail when conditions allow. Cardamom harvest activity and post-monsoon birdlife give the month a distinctive local rhythm.",
  },
  {
    id: "october",
    name: "Clearer horizons",
    months: [10],
    image: img.landForest,
    alt: "Forest canopy washed clean as the monsoon eases",
    title: "Is October a good month for Munnar?",
    summary: "October brings cooler mornings, pleasant days and hills that remain lush after the rain. Occasional showers are still possible, but sightseeing and outdoor plans become easier to shape.",
    highlights: "See the tea country from Lockhart Gap and Top Station, then explore Marayoor's heritage, Munnar's historic church or the region's cardamom and pepper landscapes.",
    experience: "Tea walks, spice visits and guided hikes suit the season well. Navaratri, Vijayadashami and Diwali may add lamps, rituals and community celebrations, depending on the calendar.",
  },
  {
    id: "november",
    name: "Birding weather",
    months: [11],
    image: img.journeyTeaValley,
    alt: "Tea valley under clearing early-winter skies",
    title: "Why is November ideal for nature lovers?",
    summary: "November opens Munnar's early winter with cool mornings, clearing skies and excellent conditions for slow travel. Mist returns at dawn while tea slopes, forest edges and riverbanks become rewarding birding habitats.",
    highlights: "Top Station, Mattupetty, Kundala and Pallivasal offer varied scenery. Seasonal visitors may include Indian blue robin, grey wagtail and greenish warbler, though sightings are never guaranteed.",
    experience: "Set out early with a naturalist, photograph the winter light or explore a spice plantation. Thrikarthika may bring lamps and celebrations to local temples in November or December.",
  },
  {
    id: "december",
    name: "Festive winter",
    months: [12],
    image: img.stayMunnarClouds,
    alt: "A Munnar resort emerging through low winter cloud",
    title: "What makes December magical in Munnar?",
    summary: "December combines cold mornings, misted tea gardens and a festive atmosphere across Munnar. Higher elevations may see frost during cold spells, but snowfall is not a normal feature of the region.",
    highlights: "Top Station, Devikulam, Mattupetty and Kundala show the hills in winter light, while Munnar's historic churches become especially atmospheric around Christmas.",
    experience: "Plan a winter sunrise, plantation walk or village visit, then return for a warm, quiet evening. Christmas, New Year and local temple festivals make advance booking worthwhile.",
  },
];

export const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const monthFaqs = [
  [
    { question: "Does Munnar experience frost in January?", answer: "Frost can form on especially cold mornings in higher areas such as Mattupetty, Devikulam and Kannimala. It is weather-dependent and does not occur everywhere in Munnar." },
    { question: "Is January a good time for a honeymoon in Munnar?", answer: "Yes. Cool weather, misty tea gardens and clear mountain views make January especially appealing for couples and quiet scenic stays." },
    { question: "Can visitors experience Pongal in Munnar?", answer: "Pongal is celebrated in many Tamil tea-estate communities around mid-January. Programmes vary between estates and villages, so ask locally before planning a visit." },
  ],
  [
    { question: "Is February a good time to visit Munnar?", answer: "Yes. February usually brings pleasant days, cool evenings and clear views, making sightseeing, cycling and guided outdoor activities comfortable." },
    { question: "Can I see jacaranda flowers in February?", answer: "The first jacaranda blooms may appear towards late February around selected parts of Pallivasal, Gap Road and Chinnakanal. Timing changes with the weather." },
    { question: "Is Eravikulam National Park open in February?", answer: "The park commonly closes during the Nilgiri tahr calving season, often across February and March. Check the current Forest Department announcement before travelling." },
  ],
  [
    { question: "Can I go trekking in Munnar in March?", answer: "March is often suitable for trekking because many days are dry and clear. Access still depends on the route, weather and local permissions, so use an authorised guide." },
    { question: "Can I see jacaranda flowers in March?", answer: "March is commonly associated with Munnar's main jacaranda flowering period in selected locations, although the intensity and exact timing vary each year." },
    { question: "Is Eravikulam National Park open in March?", answer: "It generally remains closed for part of March to protect calving Nilgiri tahrs. Confirm the official reopening date before including it in your itinerary." },
  ],
  [
    { question: "Is Munnar cooler than other parts of Kerala in April?", answer: "Generally, yes. Munnar's elevation keeps it cooler than much of Kerala's lowlands, although afternoons can still feel warm in direct sun." },
    { question: "Can I visit Eravikulam National Park in April?", answer: "The park often reopens after its seasonal conservation closure, but the date is announced officially and can change from year to year." },
    { question: "Which flowers bloom in Munnar during April?", answer: "Golden kanikonna and red gulmohar may colour parts of the region, with garden flowers and occasional late jacaranda adding to the display." },
  ],
  [
    { question: "Is Munnar a good summer destination in May?", answer: "Yes. Munnar is generally cooler than the plains and offers tea-estate walks, gardens, viewpoints and family-friendly sightseeing during the summer holidays." },
    { question: "Is the Munnar Flower Show held in May?", answer: "It is often scheduled during the first part of May, but dates and programmes change. Check the latest DTPC or local tourism announcement." },
    { question: "Does it rain in Munnar in May?", answer: "Pre-monsoon showers become more likely towards the end of May. They are often brief, while the southwest monsoon normally develops around June." },
  ],
  [
    { question: "Which Munnar waterfalls are best during the monsoon?", answer: "Attukad, Lakkam, Nyayamakad, Valara and Cheeyappara can be impressive in the rains. Access may close without notice, so view them only from designated safe areas." },
    { question: "Is June a good time to visit Munnar?", answer: "June suits travellers who enjoy rain, mist, waterfalls and quieter stays. Heavy rainfall can alter road conditions and outdoor plans, so keep the itinerary flexible." },
    { question: "Can I trek in Munnar in June?", answer: "Only when rainfall, trail conditions and official access allow it. Some routes close during heavy rain; always check with an authorised local operator." },
  ],
  [
    { question: "Is Munnar worth visiting in July?", answer: "Yes, for guests who enjoy deep-monsoon scenery, peaceful stays and wellness experiences. Expect frequent rain and allow plans to change with local conditions." },
    { question: "Is July suitable for Ayurveda in Munnar?", answer: "July overlaps with Kerala's traditional Karkidakam wellness season, when many retreats offer Ayurvedic therapies and restorative seasonal programmes." },
    { question: "Can I see orchids and wildflowers in July?", answer: "The wet season supports orchids, balsams, cobra lilies, ferns and other moisture-loving plants. Sightings and flowering windows depend on habitat and rainfall." },
  ],
  [
    { question: "Can I see Neelakurinji in Munnar in August?", answer: "Only during an officially confirmed flowering year. Neelakurinji follows an approximately 12-year mass-flowering cycle and should not be expected every August." },
    { question: "Is August a good time to visit Munnar?", answer: "Yes, if you enjoy green landscapes, mixed monsoon weather, farm visits and Onam traditions. Outdoor access depends on rainfall." },
    { question: "Can visitors experience Onam in Munnar?", answer: "Onam may fall in August or September. Resorts and communities often create pookalams, serve Onasadya and host cultural programmes around the festival." },
  ],
  [
    { question: "Is September good for sightseeing in Munnar?", answer: "Yes. The hills remain green, waterfalls continue flowing and clearer intervals become more frequent as the southwest monsoon begins to ease." },
    { question: "Can I see Neelakurinji in September?", answer: "Only in a designated flowering year and at officially accessible sites. Always check current conservation and visitor announcements." },
    { question: "Are Munnar trekking routes open in September?", answer: "Some routes may reopen as rainfall reduces, but conditions vary. Confirm access and safety with an authorised guide before setting out." },
  ],
  [
    { question: "What is Munnar's weather like in October?", answer: "October usually brings cool mornings and pleasant days, with occasional northeast-monsoon showers. The landscape remains notably green after the rains." },
    { question: "Is October suitable for trekking in Munnar?", answer: "It can be, provided recent rain has not affected the trail. Use permitted routes and check conditions with a recognised local operator." },
    { question: "Can I experience Diwali in Munnar in October?", answer: "Diwali can fall in October or November. Plantation communities may celebrate with lamps, decorations, new clothes and family gatherings." },
  ],
  [
    { question: "Is November good for birdwatching in Munnar?", answer: "Yes. Cooler mornings and seasonal visitors make November rewarding for birding around tea gardens, forests and river edges, especially with a naturalist." },
    { question: "Which flowers can I see in November?", answer: "Rattlepod, wild sunflower and early poinsettia may be visible in suitable areas. Blooming varies with elevation, habitat and weather." },
    { question: "Are temple festivals held in November?", answer: "Thrikarthika may fall in November or December. Local temples can hold lamp-lighting, prayers and cultural programmes according to their annual calendar." },
  ],
  [
    { question: "Does it snow in Munnar in December?", answer: "No. Snowfall is not normal in Munnar, although frost can appear in some higher-altitude areas during particularly cold mornings." },
    { question: "Can I experience village festivals in December?", answer: "Some plantation and village temples hold annual celebrations in December. Dates, rituals and public access differ, so confirm locally before attending." },
    { question: "Is December good for a family holiday in Munnar?", answer: "Yes. Winter scenery, Christmas celebrations and comfortable sightseeing make December popular with families. Holiday-period stays should be booked early." },
  ],
];

export const monthGuideDetails = [
  {
    weather: "Usually 10–23°C, with cold mornings, pleasant afternoons and possible frost in higher areas during sharper cold spells.",
    nature: ["Morning mist over tea gardens", "Red coral-tree flowers and occasional tea blossoms", "Early apple buds around Kanthalloor", "Good conditions for sunrise views and birdwatching"],
    culture: ["Four-day Pongal traditions in Tamil plantation communities", "Possible winter carnival, marathon or cycling events", "Temple visits and estate-community celebrations"],
    produce: ["Tea plucking continues at a slower winter pace", "Cardamom harvest may continue", "Marayoor's traditional sugarcane jaggery", "Early orchard activity in Kanthalloor"],
    places: ["Mattupetty Dam", "Top Station", "Kundala Lake", "Devikulam", "Kanthalloor farms", "Marayoor heritage sites"],
    activities: ["Sunrise and landscape photography", "Guided tea-estate walks", "Tea-factory visits", "Village and farm experiences", "Birdwatching", "Permitted nature trails"],
    planning: "Pack a warm jacket, comfortable walking shoes and a lighter daytime layer. Higher viewpoints can feel much colder than Munnar town.",
    bestFor: "Couples, families, photographers, birdwatchers and travellers who enjoy crisp mountain weather.",
  },
  {
    weather: "Usually 14–25°C, with sunny days, cool mornings and generally clear mountain views.",
    nature: ["Early jacaranda colour in selected locations", "Orange African tulip and silver-oak flowers", "Apple blossom around Kanthalloor", "Comfortable conditions for longer outdoor days"],
    culture: ["Maha Shivaratri or Thaipusam may fall in this period", "The historic Tata Finlay Shield football tournament may be scheduled", "Local temples reveal plantation-community traditions"],
    produce: ["Winter tea plucking continues", "Late cardamom picking in suitable areas", "Vegetable farms around Vattavada", "Fruit-orchard blossom in Kanthalloor"],
    places: ["Gap Road", "Chokramudi", "Vattavada", "Kanthalloor", "Mattupetty", "Pallivasal and Chinnakanal"],
    activities: ["Guided trekking", "Cycling", "Tea tasting", "Farm visits", "Flower photography", "Early-morning birding"],
    planning: "Carry a light jacket for mornings, sun protection for open viewpoints and supportive shoes for farms or trails.",
    bestFor: "Active couples, families, cyclists, trekkers and visitors interested in flowering landscapes.",
  },
  {
    weather: "Usually 15–26°C. Afternoons become warmer, while mornings remain comfortable and many days stay clear.",
    nature: ["Jacaranda may reach its strongest display", "Golden-orange silver-oak flowers above tea fields", "Roadside wildflowers", "Clear light for wide mountain photography"],
    culture: ["Holi gatherings may take place", "The Tata Finlay Shield may continue", "Panguni Uthiram can fall in March or April", "Plantation history remains part of the local story"],
    produce: ["Fresh tea shoots appear", "Regular tea plucking and processing", "Cardamom nursery preparation", "Marayoor's main jaggery season begins winding down"],
    places: ["Chokramudi", "Top Station", "Lockhart Gap", "Mattupetty", "Blossom Park", "Tea Museum", "Authorised Meesapulimala routes"],
    activities: ["Trekking and mountain walks", "Scenic cycling", "Tea-factory visits", "Sunrise photography", "Village exploration", "Birdwatching"],
    planning: "Choose breathable daytime clothing, a light morning layer, sun protection and enough water for longer outdoor plans.",
    bestFor: "Trekkers, cyclists, flower photographers and travellers seeking active days before peak summer.",
  },
  {
    weather: "Usually 17–26°C, with warm afternoons, comfortable mornings and occasional pre-monsoon showers.",
    nature: ["Golden kanikonna around Vishu", "Red gulmohar in lower areas", "Easter lilies near churches and gardens", "Late jacaranda in selected pockets"],
    culture: ["Vishu and traditional Vishukkani", "Tamil Puthandu celebrations", "Easter services at historic churches", "Possible Panguni Uthiram events"],
    produce: ["Tea plucking remains active", "Cardamom and pepper plantation work", "Nutmeg harvest in suitable areas", "Mango and jackfruit in the wider region"],
    places: ["Eravikulam National Park when reopened", "Mattupetty Dam", "Kundala Lake", "Tea Museum", "CSI Christ Church", "Spice-growing landscapes"],
    activities: ["Scenic drives", "Tea-estate walks", "Church and temple visits", "Birdwatching", "Spice-farm visits", "Flower photography"],
    planning: "Wear light clothing and walking shoes, and carry sunscreen plus a compact umbrella or rain jacket.",
    bestFor: "Families on summer break, couples, culture lovers and travellers seeking a cooler Kerala escape.",
  },
  {
    weather: "Usually 18–26°C. Mornings are pleasant, afternoons can be warm and pre-monsoon showers become more likely later in the month.",
    nature: ["Bright gulmohar along some roads", "Seasonal roses, dahlias and marigolds", "Possible ground orchids after early rain", "Green tea gardens before the main monsoon"],
    culture: ["The Munnar Flower Show is often scheduled in early May", "Possible tea-and-tourism programmes", "Church calendar events and summer cultural shows", "Local food stalls and performances"],
    produce: ["Active tea plucking and factory work", "Plantation preparation for monsoon", "Late nutmeg harvest", "Cardamom and pepper cultivation"],
    places: ["Government Botanical Garden", "Blossom Park", "Mattupetty", "Top Station", "Tea Museum", "Kanthalloor farms"],
    activities: ["Flower-show visits", "Tea tasting", "Garden photography", "Farm visits", "Cycling and scenic drives", "Cooler-hour outdoor activities"],
    planning: "Pack light cotton clothing, sun protection and a light rain layer. Confirm the Flower Show dates before building a trip around it.",
    bestFor: "Families, flower lovers, couples and guests looking for a refreshing summer holiday.",
  },
  {
    weather: "Usually 17–21°C, with frequent rain, moving mist and periods of heavy southwest monsoon weather.",
    nature: ["Waterfalls and forest streams in strong flow", "Wild balsams and orchids", "Fresh ferns and mosses", "Frogs, insects and other monsoon wildlife becoming active"],
    culture: ["Monsoon life takes centre stage", "Naturalist-led herping when safe", "Ayurvedic and wellness traditions", "Plantation life during the rains"],
    produce: ["Cardamom and pepper planting", "Tea-estate maintenance", "Monsoon vegetable sowing in Vattavada and nearby villages", "Rapid new growth across plantations"],
    places: ["Attukad Waterfalls", "Lakkam Waterfalls", "Nyayamakad Waterfalls", "Muthirapuzha River", "Viripara", "Valara and Cheeyappara when accessible"],
    activities: ["Safe-viewpoint waterfall photography", "Guided monsoon walks", "Herping with a trained naturalist", "Tea experiences", "Ayurveda", "Slow indoor stays with rain views"],
    planning: "Bring waterproof outerwear, grippy footwear, spare socks and protection for electronics. Avoid fast water, slippery edges and closed routes.",
    bestFor: "Monsoon lovers, couples, naturalists, photographers and guests who enjoy quiet, flexible holidays.",
  },
  {
    weather: "Usually 16–20°C. July is often among Munnar's wettest months, with frequent rain, heavy mist and changing road conditions.",
    nature: ["Wild orchids and colourful balsams", "Cobra lilies in suitable forest habitat", "Ferns, mosses and tree ferns", "High amphibian activity"],
    culture: ["Karkidakam wellness traditions", "Ayurvedic rejuvenation programmes", "Karkidaka Kanji and seasonal food", "Quiet monsoon days shaped by rain and cloud"],
    produce: ["Apple and plum harvest may begin around Kanthalloor", "Rapid tea growth", "Early cardamom harvest activity", "Seasonal high-range vegetables"],
    places: ["Muthirapuzha River", "Attukad Waterfalls", "Pallivasal tea gardens", "Pullumala when accessible", "Kanthalloor", "Marayoor"],
    activities: ["Ayurvedic wellness", "Naturalist-led herping", "Monsoon photography", "Bird and forest observation", "Safe scenic drives", "Restful indoor experiences"],
    planning: "Use waterproof clothing and grippy shoes, carry a warm layer and keep plans adjustable around rainfall and road advisories.",
    bestFor: "Wellness travellers, couples, nature enthusiasts and anyone who prefers a peaceful off-season stay.",
  },
  {
    weather: "Usually 16–21°C, with a changing mix of sunshine, rain and mist across the green high ranges.",
    nature: ["Strong waterfalls and bright tea landscapes", "Orchids, balsams and monsoon wildflowers", "Potential Neelakurinji only in a confirmed flowering year", "Excellent green-season photography"],
    culture: ["Onam pookalams and traditional Onasadya", "Cultural programmes and traditional games", "Independence Day community events", "Kurinji-related programmes in flowering years"],
    produce: ["Apples, peaches and passion fruit around Kanthalloor", "Potatoes, beans and cool-weather vegetables in Vattavada", "Seasonal farm harvests", "Monsoon-supported high-range agriculture"],
    places: ["Mattupetty", "Kundala", "Top Station", "Vattavada", "Kanthalloor", "Official kurinji-viewing areas when announced"],
    activities: ["Onam celebrations", "Farm and orchard visits", "Guided nature walks", "Birdwatching", "Herping", "Monsoon landscape photography"],
    planning: "Carry rain protection, grippy walking shoes and a light warm layer. Follow official rules for protected grasslands and kurinji sites.",
    bestFor: "Families, culture seekers, farm visitors, nature photographers and guests travelling during a flowering year.",
  },
  {
    weather: "Typically mild and increasingly clear as the monsoon eases, though showers and wet trails can continue.",
    nature: ["Post-monsoon green across forests and plantations", "Waterfalls remaining full", "Improving mountain views", "Active birds and refreshed habitats"],
    culture: ["Onam may fall in early September", "Harvest-season village life", "Responsible nature experiences", "Local farm and heritage traditions"],
    produce: ["Cardamom harvesting gathers pace", "Seasonal fruit around Kanthalloor", "Vegetables from Vattavada", "Fresh spices and produce in local markets"],
    places: ["Eravikulam when open", "Top Station", "Mattupetty", "Marayoor", "Mankulam", "Vattavada and Kanthalloor"],
    activities: ["Waterfall visits", "Farm experiences", "Guided walks", "Birdwatching", "Cardamom and spice visits", "Marayoor heritage exploration"],
    planning: "Keep a light rain layer, walking shoes and sun protection together; a single day can move between showers and bright clear intervals.",
    bestFor: "Families, couples, photographers, farm travellers and walkers waiting for quieter post-monsoon conditions.",
  },
  {
    weather: "Usually 15–23°C, with cooler mornings, pleasant afternoons and occasional northeast-monsoon showers.",
    nature: ["Yellow tithonia and roadside wildflowers", "Deep post-monsoon green", "Changing high-altitude grasslands", "Clearer intervals for viewpoints"],
    culture: ["Navaratri and Vijayadashami", "Vidyarambham learning rituals", "Diwali may fall in October or November", "Temple and village programmes"],
    produce: ["Cardamom harvest continues", "Pepper harvest in some lower areas", "Autumn tea production", "Fresh spices in local markets"],
    places: ["Eravikulam when open", "Mattupetty", "Top Station", "Lockhart Gap", "CSI Christ Church", "Marayoor and the Tea Museum"],
    activities: ["Tea tasting", "Spice-plantation visits", "Permitted trekking", "Temple and church visits", "Flower photography", "Scenic drives"],
    planning: "Bring a light jacket, comfortable shoes and compact rain protection. Confirm trail conditions after any strong shower.",
    bestFor: "Families, couples, walkers, heritage enthusiasts and guests who want green scenery with improving weather.",
  },
  {
    weather: "Usually 13–22°C. Early winter brings cool mornings, pleasant days, retreating rain and clearer mountain views.",
    nature: ["Rattlepod flowers along parts of the Top Station route", "Wild sunflower and early poinsettia", "Seasonal migrant birds", "Misty dawns across forest and tea habitat"],
    culture: ["Thrikarthika lamp-lighting may fall in November or December", "Temple prayers and cultural programmes", "Plantation-community traditions", "Winter holiday activity begins"],
    produce: ["Cardamom and pepper harvesting", "Coffee and pepper activity at lower elevations", "Cardamom nursery work", "Fresh seasonal spices"],
    places: ["Top Station", "Mattupetty", "Kundala", "Chinnakanal", "CSI Christ Church", "Sri Subrahmanya Swamy Temple", "Pallivasal plantations"],
    activities: ["Early birdwatching", "Tea-estate walks", "Winter photography", "Permitted trekking", "Temple visits", "Spice-plantation exploration"],
    planning: "Carry a warm morning layer, comfortable shoes, binoculars and a camera. Birding is usually most rewarding soon after sunrise.",
    bestFor: "Birdwatchers, photographers, couples, families and travellers who enjoy gentle early-winter weather.",
  },
  {
    weather: "Usually 10–21°C, with cold mornings, pleasant days and possible frost at higher elevations during cold spells.",
    nature: ["Winter mist over tea plantations", "Red poinsettia in gardens", "Clear high-altitude views", "Slower tea growth in colder areas"],
    culture: ["Christmas carols, services and festive lights", "New Year programmes", "Village temple festivals and processions", "Traditional music, dance and community food", "Mandala season observances"],
    produce: ["Cardamom harvesting and curing", "Nutmeg season beginning", "Pepper and spice processing", "Winter vegetables from Vattavada"],
    places: ["Top Station", "Mattupetty", "Kundala", "Devikulam", "Tea Museum", "CSI Christ Church", "Mount Carmel Basilica", "Kanthalloor"],
    activities: ["Christmas and New Year events", "Winter sunrise drives", "Tea walks", "Birdwatching", "Church and temple visits", "Farm and spice experiences"],
    planning: "Pack warm layers for dawn and higher viewpoints, plus lighter clothes for sunny afternoons. Reserve early for the festive holiday period.",
    bestFor: "Families, honeymooners, culture lovers and travellers seeking a festive winter escape.",
  },
];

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
    { image: img.journeyTeaValley, alt: "Tea gardens folding into the valley at the close of day" },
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
