export type FestivalAnimation = "snow" | "fireworks" | "none";

export interface FestivalGreeting {
  name: string;
  startDate: string; // YYYY-MM-DD
  endDate: string;   // YYYY-MM-DD
  imageUrl: string;
  animation?: FestivalAnimation;
  soundUrl?: string;
}

export const FESTIVAL_GREETINGS: FestivalGreeting[] = [
  {
    name: "Christmas 1",
    startDate: "2025-12-24",
    endDate: "2025-12-25",
    imageUrl: "/images/Xmas_tsd.png",
    animation: "snow",
    soundUrl: "/sounds/christmas-jingle.mp3",
  },
  {
    name: "Christmas 2",
    startDate: "2025-12-21",
    endDate: "2025-12-22",
    imageUrl: "/images/christmas_2.jpg",
    animation: "fireworks",
    soundUrl: "/sounds/christmas-jingle.mp3",
  },
  
  {
    name: "NewYear",
    startDate: "2025-12-31",
    endDate: "2026-01-01",
    imageUrl: "/images/newyear-greeting.jpg",
    animation: "fireworks",
    soundUrl: "/sounds/fireworks.mp3",
  },
];
