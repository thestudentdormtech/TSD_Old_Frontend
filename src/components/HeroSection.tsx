import React from "react";
import { motion } from "framer-motion";

interface HeroSectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  reverse?: boolean;
  image?: string; // optional image URL
  background?: boolean; // use gradient if true
}

const HeroSection: React.FC<HeroSectionProps> = ({
  id,
  title,
  children,
  reverse = false,
  background = false,
  image,
}) => {
  return (
    <section
      id={id}
      className={`relative w-full h-screen py-16 px-6 flex items-center justify-center ${
        background || image ? "text-white" : "text-gray-900"
      }`}
      style={
        image
          ? {
              backgroundImage: `url(${image})`,
              backgroundSize: "contain",
              backgroundRepeat: "repeat",
              backgroundPosition: "center",
              minHeight: "500px",
            }
          : background
          ? {
              background: "linear-gradient(135deg, #004AAD, #F9943B)",
              minHeight: "500px",
            }
          : {}
      }
    >
      {/* Optional overlay for readability */}
      {(image || background) && <div className="absolute "></div>}

      {/* Centered container */}
      <motion.div
        className="relative z-10 max-w-3xl text-center flex flex-col items-center justify-center space-y-2"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>

        <div className="text-lg flex flex-col items-center space-y-2">
          {React.Children.map(children, (child) => (
            <span className="whitespace-nowrap">{child}</span>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
