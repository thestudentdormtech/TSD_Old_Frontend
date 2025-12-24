// Home.tsx
import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import StudentResources from "../components/StudentResources";
import BlogTestimonials from "../components/BlogTestimonials";
import EventsSection from "../components/EventsSection";
import StudentFunZone from "../components/StudentFunZone";
import PartnerSection from "../components/PartnerSection";
import ContactForm from "../components/ContactForm";
import NavigationButtons from "../components/NavigationButtons";
import FestivalGreetingPopup from "../components/FestivalGreetingPopup";
import {
  FESTIVAL_GREETINGS,
  FestivalGreeting,
} from "../data/festivalGreetings";


interface HomeProps {
  overlay?: "light" | "ultraLight";
}

/**
 * find active festival based on today's date
 */
const getActiveFestival = (): FestivalGreeting | null => {
  const now = new Date();

  return (
    FESTIVAL_GREETINGS.find((festival) => {
      const start = new Date(festival.startDate);
      const end = new Date(festival.endDate);

      // ✅ Make end date inclusive till end of day
      end.setHours(23, 59, 59, 999);

      return now >= start && now <= end;
    }) || null
  );
};


export default function Home({ overlay = "light" }: HomeProps) {
  const [activeFestival, setActiveFestival] =
    useState<FestivalGreeting | null>(null);

  useEffect(() => {
    const festival = getActiveFestival();
    if (!festival) return;

    const storageKey = `festivalPopupShown_${festival.name}`;

    if (!sessionStorage.getItem(storageKey)) {
      setActiveFestival(festival);
      sessionStorage.setItem(storageKey, "true");
    }
  }, []);

  return (
    <div className="relative w-full overflow-x-hidden">
          {/* Festival Greeting Popup */}
      {activeFestival && (
        <FestivalGreetingPopup
          imageUrl={activeFestival.imageUrl}
          animation={activeFestival.animation}
          soundUrl={activeFestival.soundUrl}
          onClose={() => setActiveFestival(null)}
        />
      )}
      <Navbar />

      {/* Fixed Navbar */}
      <Navbar />

     <Hero overlay={overlay} navbarOffset="pt-16"
      data-track="interaction"
      data-track-info='{"page":"home","section":"hero","element":"mount","label":"hero_mount","device":"auto","ts":"auto"}' />

<StudentResources
  data-track="interaction"
  data-track-info='{"page":"home","section":"resources","element":"mount","label":"resources_mount","device":"auto","ts":"auto"}' />

<BlogTestimonials
  data-track="interaction"
  data-track-info='{"page":"home","section":"blog_testimonials","element":"mount","label":"blog_testimonials_mount","device":"auto","ts":"auto"}' />

<StudentFunZone
  data-track="interaction"
  data-track-info='{"page":"home","section":"fun_zone_preview","element":"mount","label":"fun_zone_preview_mount","device":"auto","ts":"auto"}' />

<PartnerSection
  data-track="interaction"
  data-track-info='{"page":"home","section":"partners","element":"mount","label":"partners_mount","device":"auto","ts":"auto"}' />

<ContactForm
  data-track="interaction"
  data-track-info='{"page":"home","section":"contact_form","element":"mount","label":"contact_form_mount","device":"auto","ts":"auto"}' />

      <NavigationButtons/>
    </div>
  );
}
