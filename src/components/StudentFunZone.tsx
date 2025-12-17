import { useEffect, useState, useRef } from "react";
import RiddleCard from "../components/RiddleCard";
import OnThisDayCard from "../components/OnThisDayCard";
import PollCard from "../components/PollCard";
import QuoteCard from "./QuoteCard";
import "../style/puzzle.css";
import { Link } from "react-router-dom";

export default function StudentFunZone() {
  const [visibleBoxes, setVisibleBoxes] = useState<number[]>([]);
  const [showImages, setShowImages] = useState(true);
  const [showContent, setShowContent] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const START_DELAY = 1000; // 1 second
  const ANIMATION_STAGGER = 1000; // 1 second
  const FADE_OUT_DELAY = 6000;
  const CONTENT_SHOW_DELAY = 6500;

  const boxes = ["box1", "box2", "box3", "box4"];

  const pieceContents = [
    { component: <RiddleCard />, textColor: "white" },       
    { component: <OnThisDayCard textColor="#F9943B" />, textColor: "white" }, 
    { component: <PollCard />, textColor: "#002060" },       
    { component: <QuoteCard />, textColor: "#002060" },      
  ];

  const bgImages = [
    '/images/funzone/00.png',
    '/images/funzone/10.png',
    '/images/funzone/01.png',
    '/images/funzone/11.png',
  ];

  useEffect(() => {
  const timers: number[] = [];

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const isMobile = window.innerWidth < 768; // mobile breakpoint

          // Mobile-specific delays
          const mobileStagger = 300; 
          const mobileContentDelay = 2000; // 2 seconds for mobile content

          const stagger = isMobile ? mobileStagger : ANIMATION_STAGGER;
          const contentDelay = isMobile ? mobileContentDelay : CONTENT_SHOW_DELAY;

          // Animate puzzle pieces dropping in
          boxes.forEach((_, i) => {
            timers.push(
              setTimeout(() => {
                setVisibleBoxes((prev) =>
                  prev.includes(i) ? prev : [...prev, i]
                );
              }, START_DELAY + i * stagger)
            );
          });

          // Fade out images after delay
          timers.push(
            setTimeout(() => setShowImages(true), START_DELAY + FADE_OUT_DELAY)
          );

          // Show content after delay
          timers.push(
            setTimeout(() => setShowContent(true), START_DELAY + contentDelay)
          );

          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div>
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-garamond uppercase text-center text-[#02066f] mt-8 ">
        Student Fun Zone
      </h2>

      <section className="puzzle-wrapper" ref={sectionRef}>
        <div className="puzzle-container mx-auto">
          {boxes.map((cls, i) => (
            <div
              key={cls}
              className={`box ${cls} ${visibleBoxes.includes(i) ? "visible" : ""} 
                        ${!showImages ? "fade-out" : ""} ${showContent ? "show-content" : ""}`}
            >
              <div
                className="box-bg"
                aria-hidden="true"
                style={{
                  backgroundImage: `url(${bgImages[i]})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  position: 'absolute',
                  inset: 0,
                  zIndex: 1,
                  pointerEvents: 'none',
                  opacity: showContent ? 0 : 1,
                  transition: 'opacity 600ms ease',
                }}
              />

              <div
                className={`box-content fade-in`}
                style={{
                  color: pieceContents[i].textColor,
                  transitionDelay: `${0.3 * i}s`,
                  opacity: showContent ? 1 : 0,
                  transform: showContent ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'opacity 600ms ease, transform 450ms ease',
                  zIndex: 2,
                  pointerEvents: showContent ? 'auto' : 'none',
                }}
              >
                {pieceContents[i].component}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* More Fun Link */}
    {/*   <div className="mt-1 text-center">
        <Link
          to="/pages/FunZone"
          className="inline-flex items-center gap-1 text-sm md:text-lg text-[#02066f] font-medium hover:underline hover:text-[#ff6d34] transition-colors duration-300 mb-10"
        >
          More Fun <span className="text-xl">→</span>
        </Link>
      </div> */}
    </div>
  );
}
