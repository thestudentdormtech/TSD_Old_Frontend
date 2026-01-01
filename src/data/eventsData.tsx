// src/data/eventsData.ts
export type EventCategory =
  | "Academic & Career"
  | "Tech & Innovation"
  | "Music & Lifestyle"
  | "Food, Art & Culture"
  | "Sports & Fitness";

export interface Event {
  id: string;
  category: EventCategory;
  title: string;
  date: string;       // Display version
  startDate: string;  // ISO format for sorting
  endDate: string;
  location: string;
  entry: string;
  description: string[];
  image: string;
  links?: { label: string; url: string }[];
}

export const events: Event[] = [
  {
    id: "gcc-exhibition-2025",
    category: "Academic & Career",
    title: "GCC Exhibition for Training & Education",
    date: "22–24 Sep, 2025",
     startDate: "2025-09-22",
    endDate: "2025-09-24",
    location: "Etihad Arena, Abu Dhabi",
    entry: "Free entry (Open to all)",
    description: ["Discover academic institutions & universities in UAE"],
    image: "/images/events/events_2.jpg",
    links: [
      { label: "Instagram", url: "https://instagram.com/gcc_exhibition" },
      { label: "Website", url: "https://gccexhibition.com" },
    ],
  },
  {
    id: "dubai-comedy-festival-2025",
    category: "Music & Lifestyle",
    title: "Dubai Comedy Festival",
    date: "2–12 Oct, 2025",
    startDate: "2025-10-02",
    endDate:"2025-10-12",
    location: "Coca-Cola Arena & Dubai Opera",
    entry: "AED 100–300",
    description: [
      "Tom Segura, Joanne McNally, Zakir Khan & more",
      "Shows in English, Arabic, Russian & French",
    ],
    image: "/images/events/events_5.jpg",
    links: [{ label: "Website", url: "https://dubaicomedyfest.ae" }],
  },
  {
    id: "najah-expo-dxb-2025",
    category: "Academic & Career",
    title: "Najah Expo 2025 @ Dubai",
    date: "5–7 Oct, 2025",
    startDate: "2025-10-05",
    endDate:"2025-10-07",
    location: "Dubai World Trade Centre",
    entry: "Free entry",
    description: [
      "100+ universities from 20+ countries",
      "Explore undergrad & postgrad opportunities",
    ],
    image: "/images/events/events_3.jpg",
    links: [{ label: "Website", url: "https://najahexpo.com/dubai" }],
  },
  {
    id: "najah-expo-auh-2025",
    category: "Academic & Career",
    title: "Najah Expo 2025 @ Abu Dhabi",
    date: "19–21 Oct, 2025",
    startDate: "2025-10-19",
    endDate:"2025-10-21",
    location: "ADNEC Centre Abu Dhabi",
    entry: "Free entry",
    description: [
      "100+ universities from 20+ countries",
      "Explore undergrad & postgrad opportunities",
    ],
    image: "/images/events/events_9.jpg",
    links: [{ label: "Website", url: "https://informaconnect.com/najahexpo/abudhabi" }],
  },
  {
    id: "gitex-global-2025",
    category: "Tech & Innovation",
    title: "Gitex Global",
    date: "13–17 Oct, 2025",
    startDate: "2025-10-13",
    endDate:"2025-10-17",
    location: "Dubai World Trade Centre",
    entry: "AED 50 (Student ID required)",
    description: ["Explore future tech & professional networking"],
    image: "/images/events/events_4.jpg",
    links: [{ label: "Website", url: "https://gitex.com" }],
  },
  {
  id:	"harry_potter",
  category: 	"Music & Lifestyle",
  title: 	"HARRY POTTER™ FILM CONCERT SERIES",
  date:	"6-7 September, 2025 ",
  startDate:	"2025-09-06",
  endDate: 	"2025-09-07",
  location: 	"Etihad Arena, Abu Dhabi",
  entry:	"Ticket prices starting from AED 120",
  description:["The first 2 iconic Harry Potter films screened live in-sync orchestra"],
  image: 	"/images/events/events_6.jpg",
  links:	[{label:"Website",url:"https://harrypotterinconcert.com"}],
},
{
    id: "afro-beach-dxb-2025",
    category: "Music & Lifestyle",
    title: "Afro Beach DXB",
    date: "4 Oct, 2025",
    startDate: "2025-10-04",
    endDate: "2025-10-04",
    location: "Barasti Beach, Dubai",
    entry: "Tickets from AED 150",
    description: [
      "A vibrant celebration of Afrobeat music",
      "Live performances by renowned artists and DJs",
      "Electrifying beach party atmosphere"
    ],
    image: "/images/events/afro_beach_dxb.jpg",
    links: [{ label: "Website", url: "https://dubai.platinumlist.net/festival/music-festivals" }],
  },
    
    {
    id: "othello-lara-foot-2025",
    category: "Food, Art & Culture",
    title: "Shakespeare’s Othello by Lara Foot",
    date: "October 9–10, 2025",
    startDate: "2025-10-09",
    endDate: "2025-10-10",
    location: "Cultural Foundation, Abu Dhabi",
    entry: "Tickets AED 75 – AED 150",
    description: [
      "Contemporary adaptation of Shakespeare's classic tragedy.",
      "Directed by Lara Foot.",
      "Explores themes of jealousy, betrayal, and love.",
    ],
    image: "/images/events/othello-2025.jpg",
    links: [{ label: "Tickets", url: "https://abu-dhabi.platinumlist.net" }],
  },
 
  {
    id: "ilaiyaraaja-dubai-2025",
    category: "Music & Lifestyle",
    title: "Ilaiyaraaja Live",
    date: "18 Oct, 2025",
    startDate: "2025-10-18",
    endDate: "2025-10-18",
    location: "Dubai Opera, Dubai",
    entry: "Tickets from AED 300",
    description: [
      "Grand orchestral performance by the maestro of Indian film music",
      "Legendary compositions live on stage"
    ],
    image: "/images/events/ilaiyaraaja.jpg",
    links: [{ label: "Website", url: "https://dubaiopera.com/en-US/product-details?ID=f1f0ad72-f8e9-ef11-9341-000d3ae9d3df" }],
  },
   
  {
    id: "global-food-week-abu-dhabi-2025",
    category: "Food, Art & Culture",
    title: "Global Food Week",
    date: "21–23 Oct, 2025",
    startDate: "2025-10-21",
    endDate: "2025-10-23",
    location: "ADNEC Centre, Abu Dhabi",
    entry: "Tickets from AED 120",
    description: [
      "Global platform driving sustainable solutions for food systems",
      "Discussions, exhibitions, and collaborations with international experts"
    ],
    image: "/images/events/global_food_week.jpg",
    links: [{ label: "Website", url: "https://www.globalfoodweek.ae" }],
  },
    {
    id: "festival-of-cake-dubai-2025",
    category: "Food, Art & Culture",
    title: "Festival of Cake",
    date: "28 Nov – 2 Dec 2025",
    startDate: "2025-11-28",
    endDate: "2025-12-02",
    location: "Expo City Dubai",
    entry: "From AED 50",
    description: [
      "A five-day celebration of baking brilliance, creativity, and irresistible treats.",
      "Featuring world-renowned chefs, interactive workshops, and mouth-watering desserts.",
      "Highlights include the Festival of Cake Bake-Off competition, a giant sprinkles pool, and hundreds of global desserts."
    ],
    image: "/images/events/festival_of_cake.jpg",
    links: [
      { label: "Official Website", url: "https://festivalofcake.com" },
      
    ]
  },
  {
    id: "gulf-news-edufair-dubai-2025",
    category: "Academic & Career",
    title: "Gulf News Edufair Dubai",
    date: "03-05 October 2025",
    startDate: "2025-10-03",
    endDate: "2025-10-05",
    location: "The H Dubai, 1 Sheikh Zayed Rd, Dubai",
    entry: "Free entry",
    description: [
      "The UAE's biggest education event for students and parents",
      "Explore educational opportunities and meet university representatives",
      "Attend seminars on various academic programs"
    ],
    image: "/images/events/gulf_news_edufair.jpg",
    links: [{ label: "Website", url: "https://events.gulfnews.com/EdufairDubai" }],
  },
  {
    id: "international-education-fair-dxb-2025",
    category: "Academic & Career",
    title: "International Education Fair @Dubai",
    date: "11–12 Oct, 2025",
    startDate: "2025-10-11",
    endDate: "2025-10-12",
    location: "Millennium Plaza Downtown Hotel, Dubai",
    entry: "Free entry",
    description: [
      "Meet representatives from top schools and universities",
      "Explore academic programs and admission options",
      "Gather information on scholarships and student support"
    ],
    image: "/images/events/international_edu_fair.jpg",
    links: [{ label: "Website", url: "https://www.educationfair.net/event/international-education-fair-united-arab-emirates/" }],
  },
  {
    id: "international-education-fair-auh-2025",
    category: "Academic & Career",
    title: "International Education Fair @Abu Dhabi",
    date: "12 Oct, 2025",
    startDate: "2025-10-12",
    endDate: "2025-10-12",
    location: "Sheraton Abu Dhabi Hotel and Resort, Abu Dhabi",
    entry: "Free entry",
    description: [
      "Meet representatives from top schools and universities",
      "Explore academic programs and admission options",
      "Gather information on scholarships and student support"
    ],
    image: "/images/events/international_edu_fair.jpg",
    links: [{ label: "Website", url: "https://www.educationfair.net/event/international-education-fair-united-arab-emirates/" }],
  },
  {
    id: "cwmun-emirates-2025",
    category: "Academic & Career",
    title: "CWMUN Emirates Conference",
    date: "23–28 Oct, 2025",
    startDate: "2025-10-23",
    endDate: "2025-10-28",
    location: "Sorbonne University, Abu Dhabi",
    entry: "Registration required",
    description: [
      "Model United Nations conference for middle, high, and university students",
      "Engage in diplomatic discussions and develop public speaking skills",
      "Address global issues with fellow students"
    ],
    image: "/images/events/cwmun_emirates.jpg",
    links: [{ label: "Website", url: "https://www.cwmun.org/conferences/cwmun-emirates/" }],
  },
  {
    id: "future-blockchain-summit-2025",
    category: "Tech & Innovation",
    title: "Future Blockchain Summit 2025",
    date: "October 8–10, 2025",
    startDate: "2025-10-08",
    endDate: "2025-10-10",
    location: "Dubai Harbour",
    entry: "Tickets AED 180 – AED 500",
    description: [
      "MENA’s most influential blockchain and crypto event.",
      "Focuses on Web3, DeFi, metaverse, and digital assets.",
      "Connects innovators, policymakers, and investors.",
    ],
    image: "/images/events/blockchain-summit-2025.jpg",
    links: [{ label: "Event Page", url: "https://futureblockchainsummit.com" }],
  },
  
    {
    id: "abu-dhabi-manuscripts-2025",
    category: "Food, Art & Culture",
    title: "Fourth Abu Dhabi International Conference on Manuscripts",
    date: "October 8–9, 2025",
    startDate: "2025-10-08",
    endDate: "2025-10-09",
    location: "Cultural Foundation, Abu Dhabi",
    entry: "Registration AED 200 – AED 400",
    description: [
      "Focus on the exploration and preservation of manuscripts.",
      "Brings together global experts and scholars.",
      "Highlights the role of manuscripts in cultural heritage.",
    ],
    image: "/images/events/abu-dhabi-manuscripts-2025.jpg",
    links: [{ label: "Event Page", url: "https://library.dctabudhabi.ae" }],
  },
  {
  id: "twisted-circus-2025",
  category: "Food, Art & Culture",
  title: "The Twisted Circus: Dubai’s Biggest Halloween Party",
  date: "31 Oct, 2025 – 8:00 PM to 1:00 AM",
  startDate: "2025-10-31",
  endDate: "2025-11-01",
  location: "Roll DXB, Dubai",
  entry: "Tickets from AED 50 - 125",
  description: [
    "Enter The Twisted Circus — Dubai’s wildest Halloween party!",
    "Expect spooky circus performers, DJs, killer costumes, and high-energy dance floors.",
    "The perfect night out for students ready to go all out this spooky season.",
  ],
  image: "/images/events/twisted-circus-2025.jpg",
  links: [
    { label: "Click for Tickets", url: "https://tickit.co/events/gHFb2Bn8zj6YRzZA9P5y" },
    
  ],
},
  // ===== NOVEMBER EVENTS =====
  {
    id: "untold-festival-dubai-2025",
    category: "Music & Lifestyle",
    title: "UNTOLD Festival Dubai",
    date: "6–9 Nov, 2025",
    startDate: "2025-11-06",
    endDate: "2025-11-09",
    location: "Dubai Parks & Resorts",
    entry: "AED 420 - AED 21,802",
    description: [
      "International musical fiesta",
      "Big energy. Big names.",
    ],
    image: "/images/events/untold_festival.jpg",
  },
  {
    id: "davido-5ive-alive-2025",
    category: "Music & Lifestyle",
    title: "Davido — 5IVE Alive Tour",
    date: "8 Nov, 2025",
    startDate: "2025-11-08",
    endDate: "2025-11-08",
    location: "Coca-Cola Arena, City Walk",
    entry: "From AED 175",
    description: [
      "Afrobeats sensation live",
      "Highly anticipated tour"
    ],
    image: "/images/events/davido_5ive_alive.jpg",
  },
  {
    id: "deep-purple-live-2025",
    category: "Music & Lifestyle",
    title: "Deep Purple Live in Dubai",
    date: "20 Nov, 2025",
    startDate: "2025-11-20",
    endDate: "2025-11-20",
    location: "Coca-Cola Arena",
    entry: "From AED 249",
    description: [
      "Rock legends on stage",
      "Performing chart-topping hits"
    ],
    image: "/images/events/deep_purple.jpg",
  },
  {
    id: "ronan-keating-2025",
    category: "Music & Lifestyle",
    title: "Ronan Keating — One Night Only",
    date: "21 Nov, 2025",
    startDate: "2025-11-21",
    endDate: "2025-11-21",
    location: "Dubai Media City Amphitheatre",
    entry: "From AED 199",
    description: [
      "Exclusive one-night show",
      "Sing along to classics"
    ],
    image: "/images/events/ronan_keating.jpg",
  },

  {
    id: "teddy-swims-2025",
    category: "Music & Lifestyle",
    title: "Teddy Swims Live",
    date: "22 Nov, 2025",
    startDate: "2025-11-22",
    endDate: "2025-11-22",
    location: "Coca-Cola Arena, City Walk",
    entry: "From AED 295",
    description: [
      "GRAMMY-nominated sensation",
      "Multi-platinum global artist"
    ],
    image: "/images/events/teddy_swims.jpg",
  },
  {
    id: "ministry-of-sound-classical-2025",
    category: "Music & Lifestyle",
    title: "Ministry of Sound Classical",
    date: "22 Nov, 2025",
    startDate: "2025-11-22",
    endDate: "2025-11-22",
    location: "Dubai Opera",
    entry: "From AED 290",
    description: [
      "Electronic beats with a classical twist",
      "Dancefloor nostalgia"
    ],
    image: "/images/events/ministry_sound_classical.jpg",
  },
  {
    id: "dubai-opera-ball-2025",
    category: "Music & Lifestyle",
    title: "Dubai Opera Ball (4th Annual)",
    date: "8 Nov, 2025",
    startDate: "2025-11-08",
    endDate: "2025-11-08",
    location: "Dubai Opera",
    entry: "Varies",
    description: [
      "Elegant red carpet night",
      "Performances from renowned artists"
    ],
    image: "/images/events/dubai_opera_ball.jpg",
  },
  
  {
    id: "icons-of-dubai-porsche-2025",
    category: "Food, Art & Culture",
    title: "Icons of Dubai — Porsche 5th Edition",
    date: "22–23 Nov, 2025",
    startDate: "2025-11-22",
    endDate: "2025-11-23",
    location: "D3",
    entry: "From AED 75",
    description: [
      "Luxury car showcase",
      "Lifestyle & pop culture special"
    ],
    image: "/images/events/porsche_icons.jpg",
  },
  /* {
    id: "spartan-race-hatta-2025",
    category: "Sports & Fitness",
    title: "Spartan Race Middle East — Hatta",
    date: "1 Nov, 2025",
    startDate: "2025-11-01",
    endDate: "2025-11-01",
    location: "Hatta Wadi Hub",
    entry: "From AED 110",
    description: [
      "5km Sprint & 10km Super",
      "Kids runs 1–3km"
    ],
    image: "/images/events/spartan_race_hatta.jpg",
  }, */
  {
    id: "dp-world-tour-2025",
    category: "Sports & Fitness",
    title: "DP World Tour Championship (Golf)",
    date: "13–16 Nov, 2025",
    startDate: "2025-11-13",
    endDate: "2025-11-16",
    location: "Jumeirah Golf Estates",
    entry: "Varies",
    description: [
      "Top 50 players battle across the green",
      "Final golf tournament of the season"
    ],
    image: "/images/events/dp_world_tour.jpg",
    links: [{ label: "Website", url: "https://www.europeantour.com/dpworld-tour/dp-world-tour-championship-2025" }],
  },
  {
    id: "dubai-run-2025",
    category: "Sports & Fitness",
    title: "Dubai Run (Dubai Fitness Challenge)",
    date: "23 Nov, 2025",
    startDate: "2025-11-23",
    endDate: "2025-11-23",
    location: "Sheikh Zayed Road",
    entry: "Free",
    description: [
      "5km or 10km route",
      "Part of Dubai Fitness Challenge"
    ],
    image: "/images/events/dubai_run.jpg",
    links: [{ label: "Website", url: "https://www.dubaifitnesschallenge.com/en/whats-on/events/dubai-run-2025/" }],
  },
  {
    id: "dubai-sevens-festival-2025",
    category: "Sports & Fitness",
    title: "Dubai Sevens Festival",
    date: "28–30 Nov, 2025",
    startDate: "2025-11-28",
    endDate: "2025-11-30",
    location: "The Sevens Stadium",
    entry: "From AED 75",
    description: [
      "Sports & music festival",
      "Family-friendly"
    ],
    image: "/images/events/dubai_sevens.jpg",
  },
// ===== JANUARY 2026 – UAE EVENTS =====

  {
    id: "dubai-marathon-2026",
    category: "Sports & Fitness",
    title: "Dubai Marathon 2026",
    date: "11 Jan, 2026",
    startDate: "2026-01-11",
    endDate: "2026-01-11",
    location: "Downtown Dubai",
    entry: "Varies (student & public categories)",
    description: [
      "One of the region’s biggest road races with 4km, 10km, and marathon distances.",
      "Good challenge for students or a fun event to watch with friends."
    ],
    image: "/images/events/dubai_marathon.jpg",
    links: [
      { label: "Official Website", url: "https://www.dubaimarathon.org/" },
      { label: "Instagram", url: "https://www.instagram.com/dubai.marathon/" }
    ]
  },
  {
    id: "dubai-design-festival-2026",
    category: "Food, Art & Culture",
    title: "Dubai Design & Art Week",
    date: "10–19 Jan, 2026",
    startDate: "2026-01-10",
    endDate: "2026-01-19",
    location: "Dubai Design District (d3)",
    entry: "Free & ticketed events",
    description: [
      "Installations, exhibitions, talks, and design markets across Dubai Design District.",
      "Great for creative students into architecture, graphics, and visual arts."
    ],
    image: "/images/events/dubai_design_week.jpg",
     links: [
      { label: "Official Website", url: "https://www.dubaidesignweek.ae/" },
      { label: "Dubai Design Week on Dubai Culture", url: "https://dubaiculture.gov.ae/en/events/dubai-design-week" }
    ]
  },
  {
    id: "al-marmoom-film-desert-2026",
    category: "Food, Art & Culture",
    title: "Al Marmoom: Film in the Desert Festival",
    date: "12–14 Jan, 2026",
    startDate: "2026-01-12",
    endDate: "2026-01-14",
    location: "Al Marmoom Desert Conservation Reserve, Dubai",
    entry: "Often free or low-cost",
    description: [
      "Outdoor screenings, workshops, and film talks under the stars in the desert.",
      "Chill movie-night alternative for dorm groups."
    ],
    image: "/images/events/al_marmoom_film.jpg",
    links: [
      { label: "Event Info (General Listing)", url: "https://allevents.in/search?query=Al%20Marmoom%20Film%20in%20the%20Desert%20Festival" }
    ]
  },
  {
    id: "quoz-arts-fest-2026",
    category: "Food, Art & Culture",
    title: "Al Quoz Arts Fest",
    date: "24–26 Jan, 2026",
    startDate: "2026-01-24",
    endDate: "2026-01-26",
    location: "Alserkal Avenue, Al Quoz",
    entry: "Often free entry",
    description: [
      "Street performances, open galleries, live music, and food trucks all weekend.",
      "Very student-friendly artsy festival with a casual, creative vibe."
    ],
    image: "/images/events/quoz_arts_fest.jpg",
    links: [
      { label: "Alserkal Avenue Official Site", url: "https://alserkalavenue.ae/" },
      { label: "General Listing & Info", url: "https://allevents.in/search?query=Al%20Quoz%20Arts%20Fest%202026" }
    ]
  },
  {
    id: "sheikh-zayed-festival-jan-2026",
    category: "Food, Art & Culture",
    title: "Sheikh Zayed Festival",
    date: "Jan 2026 (throughout the month)",
    startDate: "2026-01-01",
    endDate: "2026-01-31",
    location: "Al Wathba, Abu Dhabi",
    entry: "Varies, usually affordable",
    description: [
      "Large cultural festival with fireworks, parades, traditional markets, and performances.",
      "Good for students wanting a full day of food, culture, and shows."
    ],
    image: "/images/events/sheikh_zayed_festival.jpg",
    links: [
      { label: "Abu Dhabi Events Info", url: "https://abudhabievents.ae/" },
      { label: "General Listing & Info", url: "https://allevents.in/search?query=Sheikh%20Zayed%20Festival%20Abu%20Dhabi" }
    ]
  },

  // ---- Saadiyat Nights (Abu Dhabi) ----
  {
    id: "saadiyat-nights-diana-ross-2026",
    category: "Music & Lifestyle",
    title: "Saadiyat Nights: Diana Ross",
    date: "9 Jan, 2026",
    startDate: "2026-01-09",
    endDate: "2026-01-09",
    location: "Saadiyat Island, Abu Dhabi",
    entry: "From ~AED 250",
    description: [
      "Legendary singer Diana Ross performing live as part of Saadiyat Nights.",
      "Big open-air concert experience by the sea."
    ],
    image: "/images/events/diana_ross_saadiyat.jpg",
    links: [
      { label: "Saadiyat Nights Series", url: "https://www.saadiyatisland.ae/events/saadiyat-nights/" },
      { label: "Tickets (Ticketmaster AE)", url: "https://www.ticketmaster.ae/artist/saadiyat-nights-tickets/1227433" }
    ]
  },
  {
    id: "saadiyat-nights-ludovico-einaudi-2026",
    category: "Music & Lifestyle",
    title: "Saadiyat Nights: Ludovico Einaudi",
    date: "10 Jan, 2026",
    startDate: "2026-01-10",
    endDate: "2026-01-10",
    location: "Saadiyat Island, Abu Dhabi",
    entry: "From ~AED 250",
    description: [
      "World‑famous pianist and composer performing atmospheric piano pieces.",
      "Perfect for students into soundtracks, chill instrumental, and live orchestration."
    ],
    image: "/images/events/ludovico_einaudi_saadiyat.jpg",
    links: [
      { label: "Saadiyat Nights Series", url: "https://www.saadiyatisland.ae/events/saadiyat-nights/" },
      { label: "Event Info", url: "https://allevents.in/abu-dhabi/saadiyat-nights-ludovico-einaudi/200029161775035" }
    ]
  },
  {
    id: "saadiyat-nights-lewis-capaldi-2026",
    category: "Music & Lifestyle",
    title: "Saadiyat Nights: Lewis Capaldi",
    date: "17 Jan, 2026",
    startDate: "2026-01-17",
    endDate: "2026-01-17",
    location: "Saadiyat Island, Abu Dhabi",
    entry: "From ~AED 250",
    description: [
      "Hit singer known for emotional chart-toppers performs live in Abu Dhabi.",
      "Big sing-along energy and perfect group concert outing."
    ],
    image: "/images/events/lewis_capaldi_saadiyat.jpg",
    links: [
      { label: "Saadiyat Nights Series", url: "https://www.saadiyatisland.ae/events/saadiyat-nights/" },
      { label: "Tickets & Info", url: "https://www.ticketmaster.ae/artist/saadiyat-nights-tickets/1227433" }
    ]
  },
  {
    id: "saadiyat-nights-john-mayer-2026",
    category: "Music & Lifestyle",
    title: "Saadiyat Nights: John Mayer",
    date: "24 Jan, 2026",
    startDate: "2026-01-24",
    endDate: "2026-01-24",
    location: "Saadiyat Island, Abu Dhabi",
    entry: "From ~AED 250",
    description: [
      "Guitar icon John Mayer brings his live band and classic tracks.",
      "Great for students into live instrumentation and chill rock."
    ],
    image: "/images/events/john_mayer_saadiyat.jpg",
    links: [
      { label: "Saadiyat Nights Series", url: "https://www.saadiyatisland.ae/events/saadiyat-nights/" },
      { label: "Tickets & Info", url: "https://www.ticketmaster.ae/artist/saadiyat-nights-tickets/1227433" }
    ]
  },
  {
    id: "saadiyat-nights-max-richter-2026",
    category: "Music & Lifestyle",
    title: "Saadiyat Nights: Max Richter",
    date: "29 Jan, 2026",
    startDate: "2026-01-29",
    endDate: "2026-01-29",
    location: "Saadiyat Island, Abu Dhabi",
    entry: "From ~AED 250",
    description: [
      "Modern classical composer performing cinematic and ambient pieces live.",
      "Ideal for a more relaxed, reflective concert night."
    ],
    image: "/images/events/max_richter_saadiyat.jpg",
    links: [
      { label: "Saadiyat Nights Series", url: "https://www.saadiyatisland.ae/events/saadiyat-nights/" },
      { label: "Tickets & Info", url: "https://www.ticketmaster.ae/artist/saadiyat-nights-tickets/1227433" }
    ]
  },
  {
    id: "saadiyat-nights-ricky-martin-2026",
    category: "Music & Lifestyle",
    title: "Saadiyat Nights: Ricky Martin",
    date: "31 Jan, 2026",
    startDate: "2026-01-31",
    endDate: "2026-01-31",
    location: "Saadiyat Island, Abu Dhabi",
    entry: "From ~AED 250",
    description: [
      "High‑energy Latin pop performance closing out the Saadiyat January line-up.",
      "Great for groups looking for a full-on concert party night."
    ],
    image: "/images/events/ricky_martin_saadiyat.jpg",
    links: [
      { label: "Saadiyat Nights Series", url: "https://www.saadiyatisland.ae/events/saadiyat-nights/" },
      { label: "Tickets & Info", url: "https://www.ticketmaster.ae/artist/saadiyat-nights-tickets/1227433" }
    ]
  },

  // ---- Rockstar Anirudh & Dubai concerts ----
  {
    id: "anirudh-coca-cola-arena-2026",
    category: "Music & Lifestyle",
    title: "Rockstar Anirudh Live in Dubai",
    date: "11 Jan, 2026",
    startDate: "2026-01-11",
    endDate: "2026-01-11",
    location: "Coca-Cola Arena, City Walk",
    entry: "Approx. AED 245 – AED 595",
    description: [
      "Indian music sensation Anirudh Ravichander brings his high-energy live show to Dubai.",
      "DSF highlight with Tamil, Telugu, Malayalam, Hindi and EDM‑infused film tracks."
    ],
    image: "/images/events/anirudh_coca_cola_arena.jpg",
    links: [
      { label: "Event Info & Tickets", url: "https://www.ticketmaster.ae/artist/anirudh-ravichander-tickets" },
      { label: "Buy Tickets (Platinumlist)", url: "https://dubai.platinumlist.net/event-tickets/103455/rockstar-anirudh-live-in-dubai" }

    ]
  },
  {
    id: "camelphat-dubai-harbour-2026",
    category: "Music & Lifestyle",
    title: "CamelPhat & Mahmut Orhan — Dubai Harbour Experience",
    date: "3 Jan, 2026",
    startDate: "2026-01-03",
    endDate: "2026-01-03",
    location: "Dubai Harbour",
    entry: "From ~AED 200",
    description: [
      "Electronic and house music night with international DJs at a waterfront venue.",
      "Good for students into EDM and big-room festival sounds."
    ],
    image: "/images/events/camelphat_dubai_harbour.jpg",
    links: [
      { label: "Event Listing & Tickets", url: "https://allevents.in/search?query=CamelPhat%20Dubai%20Harbour%202026" }
    ]
  },
  {
    id: "sonny-fodera-bohemia-2026",
    category: "Music & Lifestyle",
    title: "Sonny Fodera at Bohemia Beach Club",
    date: "10 Jan, 2026",
    startDate: "2026-01-10",
    endDate: "2026-01-10",
    location: "Bohemia Beach Club, Dubai",
    entry: "From ~AED 200",
    description: [
      "Beach party vibes with house DJ Sonny Fodera.",
      "Sunset-to-night party idea for student groups."
    ],
    image: "/images/events/sonny_fodera_bohemia.jpg",
    links: [
      { label: "Event Listing & Tickets", url: "https://allevents.in/search?query=Sonny%20Fodera%20Bohemia%20Beach%20Club%20Dubai" }
    ]
  },
  {
    id: "fatboy-slim-dubai-2026",
    category: "Music & Lifestyle",
    title: "Fatboy Slim Live in Dubai",
    date: "18 Jan, 2026",
    startDate: "2026-01-18",
    endDate: "2026-01-18",
    location: "Dubai (TBC venue)",
    entry: "From ~AED 200",
    description: [
      "Legendary DJ playing a mix of classic and modern dance anthems.",
      "Throwback energy plus rave vibes for a big night out."
    ],
    image: "/images/events/fatboy_slim_dubai.jpg",
    links: [
      { label: "Event Listing & Tickets", url: "https://allevents.in/search?query=Fatboy%20Slim%20Dubai%202026" }
    ]
  },
  {
    id: "steve-aoki-dubai-2026",
    category: "Music & Lifestyle",
    title: "Steve Aoki Live in Dubai",
    date: "20 Jan, 2026",
    startDate: "2026-01-20",
    endDate: "2026-01-20",
    location: "Dubai (TBC venue)",
    entry: "From ~AED 250",
    description: [
      "High‑intensity EDM show with festival‑style production.",
      "Big drops, big lights, and full crowd-participation energy."
    ],
    image: "/images/events/steve_aoki_dubai.jpg",
     links: [
      { label: "Event Listing & Tickets", url: "https://allevents.in/search?query=Steve%20Aoki%20Dubai%202026" }
    ]
  },
  {
    id: "metro-boomin-dubai-2026",
    category: "Music & Lifestyle",
    title: "Metro Boomin Live in Dubai",
    date: "31 Jan, 2026",
    startDate: "2026-01-31",
    endDate: "2026-01-31",
    location: "Dubai (TBC venue)",
    entry: "From ~AED 250",
    description: [
      "Top hip‑hop producer behind huge global tracks playing a live set.",
      "Must‑see for trap, rap, and hip‑hop fans in the dorm community."
    ],
    image: "/images/events/metro_boomin_dubai.jpg",
    links: [
      { label: "Event Listing & Tickets", url: "https://allevents.in/search?query=Metro%20Boomin%20Dubai%202026" }
    ]
  },

  // ---- A.R. Rahman (big student draw) ----
  {
    id: "ar-rahman-etihad-arena-2026",
    category: "Music & Lifestyle",
    title: "A.R. Rahman Live in Concert",
    date: "23 Jan, 2026",
    startDate: "2026-01-23",
    endDate: "2026-01-23",
    location: "Etihad Arena, Yas Island, Abu Dhabi",
    entry: "From ~AED 195",
    description: [
      "Oscar‑winning composer performing iconic film tracks and original music.",
      "Huge appeal for students from across India and the wider region."
    ],
    image: "/images/events/ar_rahman_etihad.jpg",
    links: [
      { label: "Event Listing & Tickets", url: "https://allevents.in/search?query=A.R.%20Rahman%20Etihad%20Arena%202026" },
      { label: "Buy Tickets (Etihad Arena Official)", url: "https://www.etihadarena.ae/en/event-booking/ar-rahman-live" },
    { label: "Buy Tickets (Platinumlist)", url: "https://abu-dhabi.platinumlist.net/event-tickets/102026/ar-rahman-live-in-concert-2025" },

    ]
  },
];

// 💡 Category-based Pro Tips
export const categoryTips: Record<EventCategory, string[]> = {
  "Academic & Career": [
    "If you collect contact details at a fair, send a short thank-you or LinkedIn connection request the next day.",
    "Dress one notch smarter than you think. Smart casual with confidence is always a win.",
  ],
  "Tech & Innovation": [
    "Popular student events fill up quickly. Register  as soon as the envent drops, even if you’re not 100% sure you’ll attend.",
    "Bring a notebook or tablet for jotting down startup/AI trends you hear.",
  ],
  "Music & Lifestyle": [
    "If the event is free, it’ll likely be packed. Arrive early to grab good seats, food, merch, or a proper networking opportunity before the crowd builds.",
    "You can always cancel later.",
    "Check ticket bundles. Festivals often have cheaper day passes if you plan ahead.",
  ],
  "Food, Art & Culture": [
    "Follow event hashtags on Instagram to discover side exhibitions or pop-ups happening around the main event.",
  ],
  "Sports & Fitness": []
};
