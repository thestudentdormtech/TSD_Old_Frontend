import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { Calendar, MapPin, Ticket } from "lucide-react";
import { events, Event } from "../data/eventsData";
import { motion } from "framer-motion";

// Parent card animation variants
const cardVariants = {
  left: {
    hidden: { opacity: 0, x: -50, scale: 0.95 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        delay: i * 0.2,
        when: "beforeChildren",
        staggerChildren: 0.1,
      },
    }),
  },
  right: {
    hidden: { opacity: 0, x: 50, scale: 0.95 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        delay: i * 0.2,
        when: "beforeChildren",
        staggerChildren: 0.1,
      },
    }),
  },
};

// Child element variants
const childVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

// Individual Event Card
const EventCard = ({
  event,
  direction,
  index,
}: {
  event: Event;
  direction: "left" | "right";
  index: number;
}) => {
  const today = new Date();
  const start = new Date(event.startDate);
  const end = new Date(event.endDate);
  const isOngoing = today >= start && today <= end;

  const eventUrl = event.links?.[0]?.url || "#";

  return (
    <motion.article
      className="bg-white border rounded-lg shadow-md p-6 flex flex-col h-full relative overflow-hidden cursor-pointer"
      onClick={() => window.open(eventUrl, "_blank")}
      custom={index}
      variants={cardVariants[direction]}
      initial="hidden"
      whileInView="visible"
      whileHover={{
        scale: 1.02,
        boxShadow: "0 12px 25px rgba(0,0,0,0.15)",
        filter: "brightness(1.05)",
      }}
      viewport={{ once: true, amount: 0.3 }}
    >
      {/* Ongoing Ribbon */}
      
              {isOngoing && (
                <motion.div
                  variants={childVariants}
                  className="absolute top-0 right-0 overflow-visible"
                >
                  <div className="relative">
                    <span
                      className="absolute top-3 right-[-35px] bg-[#ff6d34] text-white text-[10px] font-bold 
                                px-10 py-1 shadow-md rotate-45 tracking-wider"
                      style={{
                        transformOrigin: "center",
                      }}
                    >
                      ONGOING
                    </span>
                  </div>
                </motion.div>
              )}
      {/* Event Image */}
      <motion.img
        src={event.image}
        alt={`${event.title} poster`}
        className="w-full aspect-video object-cover rounded-t-lg mb-4"
        loading="lazy"
        variants={childVariants}
      />

      {/* Title */}
      <motion.h3
        className="text-lg font-semibold mb-2 text-gray-900"
        variants={childVariants}
      >
        {event.title}
      </motion.h3>

      {/* Description */}
      <motion.ul
        className={`text-sm text-gray-600 mb-4 list-disc list-inside ${
          event.description.length > 2 ? "line-clamp-3" : ""
        }`}
        variants={childVariants}
      >
        {event.description.map((desc, i) => (
          <li key={i}>{desc}</li>
        ))}
      </motion.ul>

      {/* Meta Info */}
      <motion.div
        className="mt-auto space-y-1 text-xs text-gray-700"
        variants={childVariants}
      >
        <div className="flex items-center">
          <Calendar className="w-4 h-4 mr-2 text-[#02066f]" />
          {event.date}
        </div>
        <div className="flex items-center">
          <MapPin className="w-4 h-4 mr-2 text-[#02066f]" />
          {event.location}
        </div>
        <div className="flex items-center">
          <Ticket className="w-4 h-4 mr-2 text-[#02066f]" />
          {event.entry}
        </div>
      </motion.div>
    </motion.article>
  );
};

// Main Events Section
export default function EventsSection() {
  const today = new Date();

  const topEvents = useMemo(() => {
    return events
      .filter((event) => {
        const start = new Date(event.startDate);
        const end = new Date(event.endDate);
        return (today >= start && today <= end) || today < start;
      })
      .sort(
        (a, b) =>
          new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
      )
      .slice(0, 2);
  }, [today]);

  return (
    <section className="py-12 px-4  relative">
      <h2 className="text-2xl md:text-3xl font-bold font-garamond mb-2 text-white text-center">
        TOP EVENTS
      </h2>
      <p className="text-white mb-8 text-sm md:text-base text-center max-w-2xl mx-auto">
        Discover upcoming student events, workshops, and opportunities.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto items-stretch">
        {topEvents.map((event, idx) => (
          <EventCard
            key={event.id}
            event={event}
            index={idx}
            direction={idx % 2 === 0 ? "left" : "right"}
          />
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link
          to="/students/events"
          className="inline-flex items-center gap-1 text-sm md:text-lg text-white font-medium hover:underline hover:text-[#ff6d34] transition-colors duration-300"
        >
          See All Events <span className="text-lg">→</span>
        </Link>
      </div>
    </section>
  );
}
