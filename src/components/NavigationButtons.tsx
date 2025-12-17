import { useEffect, useState } from "react";
import { ChevronDown, Home, ArrowUp, Phone, ChevronUp } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function NavigationButtons() {
  const [showScrollDown, setShowScrollDown] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showEmergency, setShowEmergency] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const halfHeight = window.innerHeight * 0.5;
      setShowScrollDown(window.scrollY <= halfHeight);
      setShowBackToTop(window.scrollY > 200);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToNextSection = () => {
    const nextSection = document.querySelector("section:nth-of-type(2)");
    if (nextSection) nextSection.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div className="fixed inset-0 pointer-events-none z-40">
      {/* Home Button (always bottom-left) */}
      <motion.div
        key="home-btn"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="pointer-events-auto"
      >
        <Link
          to="/"
          className="
            fixed bottom-6 left-5 md:left-8
            bg-[#004AAD] text-white dark:bg-[#F9943B] dark:text-gray-900
            p-3 md:p-4 rounded-full shadow-lg cursor-pointer
            hover:bg-[#02066F] dark:hover:bg-[#F1EFE7]
            transition duration-300 shadow-glow
          "
          aria-label="Go to home"
        >
          <Home className="w-5 h-5 md:w-6 md:h-6" />
        </Link>
      </motion.div>

      <motion.div
        key="emergency-btn"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="pointer-events-auto"
      >
        <div className="fixed bottom-24 left-5 md:left-8 flex flex-col items-start gap-2">
          <AnimatePresence>
            {showEmergency && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-xl w-64"
              >
                <div className="space-y-3">
                  <div>
                    <p className="font-bold font-bricolage text-red-600">Police</p>
                    <a href="tel:999" className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-red-600">
                      <Phone className="w-4 h-4" /> 999
                    </a>
                    <p className="text-xs text-gray-500 mt-1">Crimes, Theft, Threats, Emergencies</p>
                  </div>
                  <div>
                    <p className="font-bold font-bricolage text-red-600">Ambulance</p>
                    <a href="tel:998" className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-red-600">
                      <Phone className="w-4 h-4" /> 998
                    </a>
                    <p className="text-xs text-gray-500 mt-1">Medical Emergencies, Injuries, Urgent Care</p>
                  </div>
                  <div>
                    <p className="font-bold font-bricolage text-red-600">Fire Department</p>
                    <a href="tel:997" className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-red-600">
                      <Phone className="w-4 h-4" /> 997
                    </a>
                    <p className="text-xs text-gray-500 mt-1">Fires, Smoke, Gas Leaks</p>
                  </div>
                  <div>
                    <p className="font-bold font-bricolage text-red-600">Civil Defence</p>
                    <a href="tel:996" className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-red-600">
                      <Phone className="w-4 h-4" /> 996
                    </a>
                    <p className="text-xs text-gray-500 mt-1">Rescue, Evacuation, Disaster Management</p>
                    
                  </div>
                  <div>
                    <p className="font-bold font-bricolage text-red-600">Traffic Accidents</p>
                    <a href="tel:999" className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-red-600">
                      <Phone className="w-4 h-4" /> 999
                    </a>
                    <p className="text-xs text-gray-500 mt-1">Road Accidents, Collisions, Traffic Emergencies</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <button
            onClick={() => setShowEmergency(!showEmergency)}
            className={`
              bg-red-600 text-white
              p-3 md:p-4 rounded-full shadow-lg cursor-pointer
              hover:bg-red-700
              transition duration-300 shadow-glow
              flex items-center justify-center
              ${showEmergency ? 'rotate-180' : ''}
            `}
            aria-label={showEmergency ? "Hide emergency numbers" : "Show emergency numbers"}
          >
            {showEmergency ? (
              <ChevronDown className="w-5 h-5 md:w-6 md:h-6" />
            ) : (
              <Phone className="w-5 h-5 md:w-6 md:h-6" />
            )}
          </button>
        </div>
      </motion.div>

      {/* Right-side Buttons */}
      <div className="fixed bottom-6 right-5 md:right-8 flex flex-col gap-3 pointer-events-auto">
        {/* Scroll Down (only on hero/top section) */}
        <AnimatePresence>
          {showScrollDown && (
            <motion.button
              key="scroll-down"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3 }}
              onClick={scrollToNextSection}
              className="
                bg-[#004AAD] text-white dark:bg-[#F9943B] dark:text-gray-900
                p-3 md:p-4 rounded-full shadow-lg cursor-pointer
                hover:bg-[#02066F] dark:hover:bg-[#F1EFE7]
                transition duration-300 shadow-glow
              "
              aria-label="Scroll down"
            >
              <ChevronDown className="w-5 h-5 md:w-6 md:h-6" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Back to Top (appears after scroll) */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              key="back-to-top"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3 }}
              onClick={scrollToTop}
              className="
                bg-[#004AAD] text-white dark:bg-[#F9943B] dark:text-gray-900
                p-3 md:p-4 rounded-full shadow-lg cursor-pointer
                hover:bg-[#02066F] dark:hover:bg-[#F1EFE7]
                transition duration-300 shadow-glow
              "
              aria-label="Back to top"
            >
              <ArrowUp className="w-5 h-5 md:w-6 md:h-6" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
