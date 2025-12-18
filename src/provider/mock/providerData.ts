// src/provider/mock/providerData.ts

export type PlanType = "Basic" | "Standard" | "Featured";

export interface ProviderPlanRules {
  planType: PlanType;
  maxListings: number;
  maxPhotos: number; // Basic = 1 photo
  analytics: {
    views: boolean;
    clicks: boolean;
    ratings: boolean;
    usefulVotes: boolean;
    reviews: boolean;
  };
}

export const PLAN_RULES: Record<PlanType, ProviderPlanRules> = {
  Basic: {
    planType: "Basic",
    maxListings: 1,
    maxPhotos: 1,
    analytics: {
      views: true,
      clicks: true,
      ratings: false,
      usefulVotes: false,
      reviews: false,
    },
  },
  Standard: {
    planType: "Standard",
    maxListings: 5,
    maxPhotos: 5,
    analytics: {
      views: true,
      clicks: true,
      ratings: true,
      usefulVotes: false,
      reviews: false,
    },
  },
  Featured: {
    planType: "Featured",
    maxListings: 8,
    maxPhotos: 8,
    analytics: {
      views: true,
      clicks: true,
      ratings: true,
      usefulVotes: true,
      reviews: true,
    },
  },
};

export interface ProviderProfile {
  email: string;
  providerId: string; // mock internal ID (not necessarily Supabase UUID)
  providerName: string;
  providerLogo: string;
  planType: PlanType;
  highlightAddon: boolean;
}

export const MOCK_PROVIDERS: Record<string, ProviderProfile> = {
  "provider1@tsd.com": {
    email: "provider1@tsd.com",
    providerId: "provider-001",
    providerName: "PalmStay Residences",
    providerLogo: "/logo1.png",
    planType: "Basic",
    highlightAddon: false,
  },
  "provider2@tsd.com": {
    email: "provider2@tsd.com",
    providerId: "provider-002",
    providerName: "UrbanNest Living",
    providerLogo: "/logo2.png",
    planType: "Standard",
    highlightAddon: true,
  },
  "provider3@tsd.com": {
    email: "provider3@tsd.com",
    providerId: "provider-003",
    providerName: "EliteCampus Homes",
    providerLogo: "/logo1.png",
    planType: "Featured",
    highlightAddon: true,
  },
};

// ✅ Same interface style you shared, with ONE addition: views
export interface AccommodationListing {
  id: string;

  // PLAN TYPE
  planType: PlanType;
  highlightAddon: boolean;

  // PROVIDER
  providerId: string;
  providerEmail: string; // helps us filter by logged-in email
  providerName: string;
  providerLogo: string;

  // PROPERTY
  propertyName: string;
  listingTitle: string;
  listingType: string;
  occupancy: string;
  genderPolicy: string;
  furnishing: string;
  roomSize: number;

  // LOCATION
  fullAddress: string;
  area: string;
  city: string;
  mapPin?: string;
  proximityNotes: string;

  // MEDIA
  photos: string[];
  floorPlan?: string;
  virtualTour?: string;
  videoUrl?: string;

  // AMENITIES
  amenities_inRoom: string[];
  amenities_building: string[];
  billsIncluded: boolean;

  // PRICING
  basePrice: number;
  priceNotes?: string;

  // ANALYTICS
  views: number; // ✅ added (you said you want views)
  clicks: number;
  ratingAverage: number;
  ratingCount: number;
  usefulCount: number;
  notUsefulCount: number;

  // FEATURED ONLY
  comments: string[];

  // META
  createdAt: string;
}

export const accommodationsListings: AccommodationListing[] = [
  // ======================
  // PROVIDER 1 (Basic) — 1 listing
  // ======================
  {
    id: "p1-listing-001",
    planType: "Basic",
    highlightAddon: false,

    providerId: "provider-001",
    providerEmail: "provider1@tsd.com",
    providerName: "PalmStay Residences",
    providerLogo: "/logo1.png",

    propertyName: "PalmStay Al Barsha",
    listingTitle: "Cozy Student Studio – Al Barsha",
    listingType: "Studio",
    occupancy: "Single",
    genderPolicy: "Mixed",
    furnishing: "Furnished",
    roomSize: 22,

    city: "Dubai",
    area: "Al Barsha",
    fullAddress: "Al Barsha, Dubai, UAE",
    proximityNotes: "10 mins to metro • Near supermarkets",

    // Basic plan -> keep many photos in data, UI will show only 1 photo
    photos: [
      "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg",
      "https://images.pexels.com/photos/164558/pexels-photo-164558.jpeg",
    ],

    amenities_inRoom: ["Wi-Fi", "AC", "Desk"],
    amenities_building: ["Security", "Laundry"],
    billsIncluded: true,

    basePrice: 3200,
    priceNotes: "Bills included (Wi-Fi, water, electricity)",

    views: 248,
    clicks: 31,
    ratingAverage: 0,
    ratingCount: 0,
    usefulCount: 0,
    notUsefulCount: 0,
    comments: [],

    createdAt: "2025-12-01",
  },

  // ======================
  // PROVIDER 2 (Standard) — 3 listings
  // ======================
  {
    id: "p2-listing-001",
    planType: "Standard",
    highlightAddon: true,

    providerId: "provider-002",
    providerEmail: "provider2@tsd.com",
    providerName: "UrbanNest Living",
    providerLogo: "/logo2.png",

    propertyName: "UrbanNest JLT",
    listingTitle: "Modern Student Apartments – JLT",
    listingType: "Studio",
    occupancy: "Single",
    genderPolicy: "Mixed",
    furnishing: "Fully Furnished",
    roomSize: 28,

    city: "Dubai",
    area: "Jumeirah Lake Towers",
    fullAddress: "JLT, Dubai, UAE",
    proximityNotes: "Walk to DMCC metro • Cafes nearby",

    photos: [
      "https://images.pexels.com/photos/259962/pexels-photo-259962.jpeg",
      "https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg",
      "https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg",
    ],

    amenities_inRoom: ["Wi-Fi", "AC", "Kitchenette"],
    amenities_building: ["Gym", "Security", "Study Room"],
    billsIncluded: false,

    basePrice: 4100,
    priceNotes: "Utilities billed separately",

    views: 612,
    clicks: 88,
    ratingAverage: 4.2,
    ratingCount: 19,
    usefulCount: 0,
    notUsefulCount: 0,
    comments: [],

    createdAt: "2025-11-20",
  },
  {
    id: "p2-listing-002",
    planType: "Standard",
    highlightAddon: false,

    providerId: "provider-002",
    providerEmail: "provider2@tsd.com",
    providerName: "UrbanNest Living",
    providerLogo: "/logo2.png",

    propertyName: "UrbanNest DIFC",
    listingTitle: "Premium Shared Living – DIFC",
    listingType: "Shared Apartment",
    occupancy: "Twin",
    genderPolicy: "Mixed",
    furnishing: "Furnished",
    roomSize: 32,

    city: "Dubai",
    area: "DIFC",
    fullAddress: "DIFC, Dubai, UAE",
    proximityNotes: "Central location • Great for internships",

    photos: [
      "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg",
      "https://images.pexels.com/photos/1669799/pexels-photo-1669799.jpeg",
    ],

    amenities_inRoom: ["Wi-Fi", "AC", "Wardrobe"],
    amenities_building: ["Security", "Pool", "Gym"],
    billsIncluded: true,

    basePrice: 3600,
    priceNotes: "All inclusive",

    views: 455,
    clicks: 52,
    ratingAverage: 3.9,
    ratingCount: 11,
    usefulCount: 0,
    notUsefulCount: 0,
    comments: [],

    createdAt: "2025-11-08",
  },
  {
    id: "p2-listing-003",
    planType: "Standard",
    highlightAddon: false,

    providerId: "provider-002",
    providerEmail: "provider2@tsd.com",
    providerName: "UrbanNest Living",
    providerLogo: "/logo2.png",

    propertyName: "UrbanNest Mankhool",
    listingTitle: "Budget-Friendly Student Rooms – Bur Dubai",
    listingType: "Private Room",
    occupancy: "Single",
    genderPolicy: "Mixed",
    furnishing: "Semi Furnished",
    roomSize: 18,

    city: "Dubai",
    area: "Bur Dubai",
    fullAddress: "Bur Dubai, Dubai, UAE",
    proximityNotes: "Bus access • Affordable area",

    photos: ["https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg"],

    amenities_inRoom: ["Wi-Fi", "AC"],
    amenities_building: ["Security", "Laundry"],
    billsIncluded: false,

    basePrice: 2400,
    priceNotes: "Low cost option",

    views: 288,
    clicks: 29,
    ratingAverage: 4.0,
    ratingCount: 6,
    usefulCount: 0,
    notUsefulCount: 0,
    comments: [],

    createdAt: "2025-10-30",
  },

  // ======================
  // PROVIDER 3 (Featured) — 6 listings
  // ======================
  {
    id: "p3-listing-001",
    planType: "Featured",
    highlightAddon: true,

    providerId: "provider-003",
    providerEmail: "provider3@tsd.com",
    providerName: "EliteCampus Homes",
    providerLogo: "/logo1.png",

    propertyName: "Elite Marina Heights",
    listingTitle: "Featured Residence – Dubai Marina (Ensuite)",
    listingType: "Ensuite",
    occupancy: "Single",
    genderPolicy: "Mixed",
    furnishing: "Fully Furnished",
    roomSize: 26,

    city: "Dubai",
    area: "Dubai Marina",
    fullAddress: "Dubai Marina, Dubai, UAE",
    proximityNotes: "Marina walk • Near tram • Gym included",

    photos: [
      "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg",
      "https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg",
      "https://images.pexels.com/photos/259962/pexels-photo-259962.jpeg",
    ],

    amenities_inRoom: ["Wi-Fi", "AC", "Ensuite", "Desk"],
    amenities_building: ["Gym", "Security", "Pool", "Study Lounge"],
    billsIncluded: true,

    basePrice: 5200,
    priceNotes: "All inclusive • Featured listing",

    views: 1290,
    clicks: 214,
    ratingAverage: 4.6,
    ratingCount: 48,
    usefulCount: 74,
    notUsefulCount: 6,
    comments: [
      "Super clean and safe. Loved the study lounge!",
      "Great location for interns in Marina.",
    ],

    createdAt: "2025-12-05",
  },
  {
    id: "p3-listing-002",
    planType: "Featured",
    highlightAddon: true,

    providerId: "provider-003",
    providerEmail: "provider3@tsd.com",
    providerName: "EliteCampus Homes",
    providerLogo: "/logo1.png",

    propertyName: "Elite JVC Studios",
    listingTitle: "Featured Studios – JVC (Student Friendly)",
    listingType: "Studio",
    occupancy: "Single",
    genderPolicy: "Mixed",
    furnishing: "Furnished",
    roomSize: 24,

    city: "Dubai",
    area: "JVC",
    fullAddress: "JVC, Dubai, UAE",
    proximityNotes: "Quiet area • Shuttle options",

    photos: [
      "https://images.pexels.com/photos/164558/pexels-photo-164558.jpeg",
      "https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg",
    ],

    amenities_inRoom: ["Wi-Fi", "AC", "Kitchenette"],
    amenities_building: ["Gym", "Security"],
    billsIncluded: false,

    basePrice: 3500,
    priceNotes: "Bills separate",

    views: 730,
    clicks: 120,
    ratingAverage: 4.3,
    ratingCount: 21,
    usefulCount: 33,
    notUsefulCount: 4,
    comments: ["Good value for money.", "Nice management and quick fixes."],

    createdAt: "2025-11-28",
  },
  {
    id: "p3-listing-003",
    planType: "Featured",
    highlightAddon: false,

    providerId: "provider-003",
    providerEmail: "provider3@tsd.com",
    providerName: "EliteCampus Homes",
    providerLogo: "/logo1.png",

    propertyName: "Elite Downtown Shared",
    listingTitle: "Downtown Shared Apartments – Premium",
    listingType: "Shared Apartment",
    occupancy: "Twin",
    genderPolicy: "Mixed",
    furnishing: "Fully Furnished",
    roomSize: 35,

    city: "Dubai",
    area: "Downtown",
    fullAddress: "Downtown Dubai, UAE",
    proximityNotes: "Close to metro • Near malls",

    photos: [
      "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg",
      "https://images.pexels.com/photos/1669799/pexels-photo-1669799.jpeg",
    ],

    amenities_inRoom: ["Wi-Fi", "AC", "Wardrobe"],
    amenities_building: ["Security", "Pool", "Gym", "Concierge"],
    billsIncluded: true,

    basePrice: 4800,
    priceNotes: "All inclusive",

    views: 520,
    clicks: 65,
    ratingAverage: 4.1,
    ratingCount: 9,
    usefulCount: 12,
    notUsefulCount: 2,
    comments: ["Great amenities!", "Bit pricey but worth it."],

    createdAt: "2025-11-10",
  },
  {
    id: "p3-listing-004",
    planType: "Featured",
    highlightAddon: false,

    providerId: "provider-003",
    providerEmail: "provider3@tsd.com",
    providerName: "EliteCampus Homes",
    providerLogo: "/logo1.png",

    propertyName: "Elite Al Nahda Rooms",
    listingTitle: "Affordable Private Rooms – Al Nahda",
    listingType: "Private Room",
    occupancy: "Single",
    genderPolicy: "Mixed",
    furnishing: "Semi Furnished",
    roomSize: 19,

    city: "Dubai",
    area: "Al Nahda",
    fullAddress: "Al Nahda, Dubai, UAE",
    proximityNotes: "Budget area • Great access to Sharjah students",

    photos: ["https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg"],

    amenities_inRoom: ["Wi-Fi", "AC"],
    amenities_building: ["Security", "Laundry"],
    billsIncluded: false,

    basePrice: 2200,
    priceNotes: "Bills separate",

    views: 210,
    clicks: 18,
    ratingAverage: 3.8,
    ratingCount: 5,
    usefulCount: 6,
    notUsefulCount: 1,
    comments: ["Decent for the price."],

    createdAt: "2025-10-22",
  },
  {
    id: "p3-listing-005",
    planType: "Featured",
    highlightAddon: true,

    providerId: "provider-003",
    providerEmail: "provider3@tsd.com",
    providerName: "EliteCampus Homes",
    providerLogo: "/logo1.png",

    propertyName: "Elite Academic Hub",
    listingTitle: "Near University Housing – Academic City",
    listingType: "Ensuite",
    occupancy: "Single",
    genderPolicy: "Mixed",
    furnishing: "Fully Furnished",
    roomSize: 27,

    city: "Dubai",
    area: "Academic City",
    fullAddress: "Dubai Academic City, UAE",
    proximityNotes: "Perfect for uni students • 5 mins drive",

    photos: [
      "https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg",
      "https://images.pexels.com/photos/259962/pexels-photo-259962.jpeg",
    ],

    amenities_inRoom: ["Wi-Fi", "AC", "Ensuite"],
    amenities_building: ["Security", "Study Room", "Cafeteria"],
    billsIncluded: true,

    basePrice: 3900,
    priceNotes: "All inclusive",

    views: 840,
    clicks: 140,
    ratingAverage: 4.5,
    ratingCount: 33,
    usefulCount: 41,
    notUsefulCount: 3,
    comments: ["Best for students!", "Quiet and very safe."],

    createdAt: "2025-12-12",
  },
  {
    id: "p3-listing-006",
    planType: "Featured",
    highlightAddon: false,

    providerId: "provider-003",
    providerEmail: "provider3@tsd.com",
    providerName: "EliteCampus Homes",
    providerLogo: "/logo1.png",

    propertyName: "Elite Sharjah Transit",
    listingTitle: "Sharjah-Friendly Accommodation – Easy Commute",
    listingType: "Shared Apartment",
    occupancy: "Twin",
    genderPolicy: "Mixed",
    furnishing: "Furnished",
    roomSize: 30,

    city: "Dubai",
    area: "Al Qusais",
    fullAddress: "Al Qusais, Dubai, UAE",
    proximityNotes: "Commute friendly • Bus routes available",

    photos: ["https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg"],

    amenities_inRoom: ["Wi-Fi", "AC"],
    amenities_building: ["Security"],
    billsIncluded: false,

    basePrice: 2600,
    priceNotes: "Bills separate",

    views: 305,
    clicks: 44,
    ratingAverage: 4.0,
    ratingCount: 8,
    usefulCount: 9,
    notUsefulCount: 1,
    comments: ["Very convenient commute."],

    createdAt: "2025-11-02",
  },
];

// ======================
// HELPERS
// ======================
export function getLoggedInEmail(): string | null {
  try {
    const raw = localStorage.getItem("tsd_user");
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    return typeof parsed?.email === "string" ? parsed.email : null;
  } catch {
    return null;
  }
}

export function getProviderProfileByEmail(email: string | null) {
  if (!email) return null;
  return MOCK_PROVIDERS[email.toLowerCase()] ?? null;
}

export function getListingsForProviderEmail(email: string | null) {
  if (!email) return [];
  return accommodationsListings.filter(
    (l) => l.providerEmail.toLowerCase() === email.toLowerCase()
  );
}
