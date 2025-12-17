// src/pages/Events.tsx
import React, { useState } from "react";
import { events, categoryTips, EventCategory } from "../../data/eventsData";
import ImageModal from "../../components/ImageModal";
import { motion } from "framer-motion";
import HouseEmoji from "../../components/HouseEmoji";

const Events: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<"All" | EventCategory>("All");
  const [modalImage, setModalImage] = useState<string | null>(null);

  const now = new Date();
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);

  const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);

  // ----------------------
  // Today’s Events (All)
  const todaysEvents = events
    .filter((event) => {
      const start = new Date(event.startDate);
      const end = new Date(event.endDate || event.startDate);
      start.setHours(0, 0, 0, 0);
      end.setHours(23, 59, 59, 999); // include full day
      return todayStart >= start && todayStart <= end;
    })
    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());

  // Upcoming Events (All)
  const upcomingEvents = events
    .filter((event) => new Date(event.startDate) > todayStart)
    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());

  // Past Events (Last Month + Current Month)
const pastEvents = events
  .filter((event) => {
    const eventDate = new Date(event.endDate || event.startDate);
    return eventDate >= lastMonthStart && eventDate < todayStart;
  })
  .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());

  // ----------------------
  // Filtered Events (Category) — ongoing first, then future
  const filteredOngoingEvents = selectedCategory !== "All"
  ? events
      .filter((event) => {
        const start = new Date(event.startDate);
        const end = new Date(event.endDate || event.startDate);
        end.setHours(23, 59, 59, 999); // include full day
        return event.category === selectedCategory && start <= now && end >= now;
      })
      .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())
  : [];

const filteredFutureEvents = selectedCategory !== "All"
  ? events
      .filter((event) => {
        const start = new Date(event.startDate);
        return event.category === selectedCategory && start > now;
      })
      .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())
  : [];

const filteredEvents = [...filteredOngoingEvents, ...filteredFutureEvents];

  // ----------------------
  

  // Category button styles
  const categoryButtonStyles: Record<EventCategory, { active: string; inactive: string }> = {
    "Academic & Career": { active: "bg-emerald-600 text-white", inactive: "bg-emerald-100 text-emerald-700 hover:bg-emerald-200" },
    "Tech & Innovation": { active: "bg-blue-600 text-white", inactive: "bg-blue-100 text-blue-700 hover:bg-blue-200" },
    "Music & Lifestyle": { active: "bg-pink-600 text-white", inactive: "bg-pink-100 text-pink-700 hover:bg-pink-200" },
    "Food, Art & Culture": { active: "bg-yellow-500 text-white", inactive: "bg-yellow-100 text-yellow-700 hover:bg-yellow-200" },
    "Sports & Fitness": { active: "bg-red-600 text-white",  inactive: "bg-red-100 text-red-700 hover:bg-red-200"},
  };

  return (
    <main className="w-full h-full bg-gradient-to-b from-gray-50 via-white to-gray-50">
      {/* Hero Section */}
      <section className="hero-section relative h-screen w-screen flex items-center justify-center text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed print:hidden"
          style={{ backgroundImage: "url('/images/student_events.jpg')" }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 max-w-5xl px-6 text-center mt-20 md:mt-0">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-garamond font-bold leading-tight uppercase text-white drop-shadow">
            Student Events
          </h1>
          <p className="text-sm sm:text-lg md:text-xl max-w-2xl mx-auto mt-2">
            Stay up-to-date with Social, Networking, Innovative and Cultural events happening around you.
          </p>
        </div>
      </section>

      {/* Sticky Category Filter */}
      <div className="sticky top-16 z-20 bg-white py-3 px-4 flex flex-wrap gap-3 justify-center shadow-md">
        <button
          className={`px-4 py-2 rounded-full shadow-sm transition font-medium flex items-center gap-2 ${
            selectedCategory === "All"
              ? "bg-blue-600 text-white shadow-lg scale-105"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
          onClick={() => setSelectedCategory("All")}
        >
          All
        </button>

        {Object.keys(categoryTips).map((category) => (
          <button
            key={category}
            className={`px-4 py-2 rounded-full shadow-sm border transition font-medium flex items-center gap-2 ${
              selectedCategory === category
                ? `${categoryButtonStyles[category as EventCategory].active} shadow-lg scale-105`
                : `${categoryButtonStyles[category as EventCategory].inactive} opacity-80`
            }`}
            onClick={() => setSelectedCategory(category as EventCategory)}
          >
            <span>{category}</span>
          </button>
        ))}
      </div>

      {/* Events Sections */}
      <section className="max-w-6xl mx-auto p-4 space-y-8">
        {selectedCategory === "All" ? (
          <>
            {todaysEvents.length > 0 && (
              <EventSection
                title="Today’s Events"
                events={todaysEvents}
                onImageClick={setModalImage}
                selectedCategory={selectedCategory}
              />
            )}
            {upcomingEvents.length > 0 && (
              <EventSection
                title="Upcoming Events"
                events={upcomingEvents}
                onImageClick={setModalImage}
                selectedCategory={selectedCategory}
              />
            )}
            {pastEvents.length > 0 && (
              <EventSection
                title="Past Events (Last Month)"
                events={pastEvents}
                faded
                onImageClick={setModalImage}
                selectedCategory={selectedCategory}
              />
            )}
          </>
        ) : (
          <>
            {/* Pro Tips First */}
            {categoryTips[selectedCategory] && (
              <div className="border-l-4 border-[#F9943B] bg-[#FFF7F0] p-4 rounded-xl mb-6">
                <h3 className="font-semibold text-lg mb-2">💡 TSD Pro Tips</h3>
                <ul className="list-disc pl-5 text-gray-700">
                  {categoryTips[selectedCategory].map((tip, idx) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Filtered Events */}
            {filteredEvents.length > 0 && (
              <EventSection
                title={`${selectedCategory} Events`}
                events={filteredEvents}
                onImageClick={setModalImage}
                selectedCategory={selectedCategory}
              />
            )}
          </>
        )}
      </section>

      {/* Image Modal */}
      {modalImage && <ImageModal src={modalImage} alt="Event full image" onClose={() => setModalImage(null)} />}
    </main>
  );
};

export default Events;

// --------------------------
// EventSection Component
interface EventSectionProps {
  title: string;
  events: typeof events;
  faded?: boolean;
  onImageClick: (src: string) => void;
  selectedCategory: string;
}

// --------------------------
// EventSection Component
const EventSection: React.FC<EventSectionProps> = ({ title, events, faded, onImageClick, selectedCategory }) => {
  const bgColor = title.includes("Today")
    ? "bg-white"
    : title.includes("Upcoming")
    ? "bg-blue-50"
    : "bg-gray-50";
  const filterSelected = selectedCategory !== "All";

  return (
    <div className={`relative p-6 rounded-xl shadow-md border border-gray-200 mb-10 ${bgColor}`}>
      <h2
        className={`text-2xl font-bold mb-4 ${
          title.includes("Today") ? "text-green-700" : faded ? "text-gray-600" : "text-tsd-blue"
        }`}
      >
        {title}
      </h2>
      {/* Grid with uniform row heights */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            onImageClick={onImageClick}
            filterSelected={filterSelected}
          />
        ))}
      </div>
    </div>
  );
};

// --------------------------
// EventCard Component
const EventCard: React.FC<EventCardProps> = ({ event, onImageClick, filterSelected = false }) => {
  const now = new Date();
  const end = new Date(event.endDate || event.startDate);
  end.setHours(23, 59, 59, 999);
  const isOngoing = new Date(event.startDate) <= now && end >= now;
  const isPast = end < now && !isOngoing;

  const handleCardClick = () => {
    if (!isPast && event.links?.[0]?.url) window.open(event.links[0].url, "_blank");
  };

  const addToCalendar = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPast) return;
    const start = new Date(event.startDate).toISOString().replace(/-|:|\.\d+/g, "");
    const endISO = new Date(event.endDate || event.startDate).toISOString().replace(/-|:|\.\d+/g, "");
    const href = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      event.title
    )}&dates=${start}/${endISO}&details=${encodeURIComponent(event.description.join(", "))}&location=${encodeURIComponent(
      event.location
    )}`;
    window.open(href, "_blank");
  };

  return (
    <motion.div
      whileHover={{ scale: isPast ? 1 : 1.02 }}
      onClick={handleCardClick}
      className={`relative rounded-xl shadow-md transition-all duration-300 flex flex-col h-full ${
        isPast ? "bg-gray-100 opacity-70 cursor-not-allowed" : "bg-white hover:shadow-xl cursor-pointer"
      }`}
    >
      {/* Top-right diagonal ribbon */}
      {filterSelected && isOngoing && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 overflow-hidden pointer-events-none"
        >
          <div className="absolute top-[10px] right-[-40px] w-[120px] bg-gradient-to-l from-orange-500 to-orange-600 text-white text-[10px] font-bold uppercase tracking-wider shadow-md rotate-45 text-center py-[3px]">
            Ongoing
          </div>
        </motion.div>
      )}

      {/* Image */}
      <div
        onClick={(e) => {
          e.stopPropagation();
          onImageClick && onImageClick(event.image);
        }}
        className="h-40 overflow-hidden cursor-zoom-in"
      >
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Card Body */}
      <div className="p-4 flex flex-col flex-1">
        {/* Top content */}
        <div className="space-y-2">
          <span className={`block text-sm font-bold ${getCategoryTextColor(event.category)}`}>
            {event.category}
          </span>
          <h3 className="font-semibold text-lg mt-1">{event.title}</h3>
          <p className="text-gray-700 text-sm">{event.date}</p>
          <p className="text-blue-900 text-sm">{event.location}</p>
          <p className="text-orange-600 text-sm">{event.entry}</p>
          <ul className="text-sm text-gray-700 mt-3 space-y-1 list-disc pl-5">
            {event.description.map((line, idx) => (
              <li key={idx}>{line}</li>
            ))}
          </ul>
        </div>

        {/* Bottom links */}
        <div className="mt-auto flex gap-3 flex-wrap">
          {event.links?.map((link, idx) => (
            <span
              key={idx}
              className={`text-sm ${isPast ? "text-gray-500" : "text-blue-600 underline"}`}
            >
              {!isPast && (
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              )}
              {isPast && link.label}
            </span>
          ))}
          <button
            onClick={addToCalendar}
            className={`text-sm ${isPast ? "text-gray-500 cursor-not-allowed" : "text-blue-600 underline"}`}
          >
            Save to Calendar
          </button>
        </div>
      </div>
    </motion.div>
  );
};



// --------------------------
// Category Text Color Helper
const getCategoryTextColor = (category: EventCategory) => {
  switch (category) {
    case "Academic & Career":
      return "text-emerald-600";
    case "Tech & Innovation":
      return "text-blue-600";
    case "Music & Lifestyle":
      return "text-pink-600";
    case "Food, Art & Culture":
      return "text-yellow-600";
    default:
      return "text-gray-600";
  }
};
