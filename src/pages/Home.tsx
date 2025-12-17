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

interface HomeProps {
  overlay?: "light" | "ultraLight";
}

export default function Home({ overlay = "light" }: HomeProps) {
  

  return (
    <div className="relative w-full overflow-x-hidden">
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
