import React, { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { blogs } from "../data/blogsData";
import { testimonials } from "../data/testimonialsData";
import EventsSection from "./EventsSection";

const topBlogs = blogs.slice(0, 2);

const BlogCard = ({ blog }: { blog: typeof topBlogs[0] }) => (
  <motion.div
    className="flex flex-col sm:flex-row items-start gap-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition h-full"
    initial={{ opacity: 0, x: -50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.6}}
  >
    <img
      src={blog.image}
      alt={blog.title}
      className="w-24 h-20 object-cover rounded-lg"
    />
    <div className="flex flex-col justify-between h-full">
      <div>
        <h3 className="text-md font-semibold text-gray-800">{blog.title}</h3>
        <p className="text-sm text-[#004AAD] mt-1">{blog.subtitle}</p>
        <p className="text-xs text-[#004AAD] mt-1">{blog.description}</p>
      </div>
      <Link to={blog.link} className="text-orange-500 text-xs mt-2">
        Read more →
      </Link>
    </div>
  </motion.div>
);

const TestimonialCard = ({ t }: { t: typeof testimonials[0] }) => (
  <motion.div
    className="flex flex-col justify-between p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all h-[260px] sm:h-[310px]"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.8, ease: "easeInOut" }}
  >
    <div className="flex-1 flex flex-col justify-center">
      <p className="text-lg text-black font-semibold font-garamond text-center mb-4 leading-relaxed">
        “{t.feedback}”
      </p>
    </div>
    <div className="mt-4">
      <p className="font-semibold text-center text-tsd-orange text-sm">
        {t.name}
      </p>
      <p className="text-xs text-center text-tsd-blue">{t.course}</p>
      <p className="text-xs text-center text-tsd-blue">{t.university}</p>
    </div>
  </motion.div>
);

export default function BlogTestimonials() {
  const blogRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [blogHeight, setBlogHeight] = useState<number | undefined>(undefined);

  // 🌟 Rotate testimonials
  const [currentIndex, setCurrentIndex] = useState(0);
  const rotationInterval = 9000; // 6 seconds per rotation

  const rotatingTestimonials = [
    testimonials[currentIndex % testimonials.length],
    testimonials[(currentIndex + 1) % testimonials.length],
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 2) % testimonials.length);
    }, rotationInterval);
    return () => clearInterval(interval);
  }, []);

  // Parallax scroll setup
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 0], ["0%", "0%"]);

  useEffect(() => {
    if (blogRef.current) setBlogHeight(blogRef.current.offsetHeight);

    const handleResize = () => {
      if (blogRef.current) setBlogHeight(blogRef.current.offsetHeight);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden">
      {/* Parallax Background */}
      <motion.div
        style={{
          y: useTransform(scrollYProgress, [0, 1], ["0%", "0%"]),
          backgroundImage: `url('/images/blog-bg_1.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className="absolute inset-0 will-change-transform"
      />

      {/* Soft Overlay */}
      <div className="absolute inset-0" />

      {/* Foreground Content */}
      <div className="relative py-12 sm:py-16 px-4">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-start mt-8">
          {/* BLOG Section */}
          <div ref={blogRef} className="space-y-6 sm:space-y-8">
            <motion.h2
              className="text-2xl sm:text-3xl font-bold font-garamond mb-4 sm:mb-6 text-white"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              BLOG
            </motion.h2>
            {topBlogs.map((blog, idx) => (
              <BlogCard key={idx} blog={blog} />
            ))}
            <div className="pt-1">
              <Link
                to="/blog/index"
                className="text-white font-medium hover:text-[#ff6d34] text-lg"
              >
                Read More Blog →
              </Link>
            </div>
          </div>

          {/* TESTIMONIALS Section */}
          <div
            style={{ minHeight: blogHeight }}
            className="space-y-6 sm:space-y-8"
          >
            <motion.h2
              className="text-2xl sm:text-3xl font-bold font-garamond mb-4 sm:mb-6 text-white"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              TESTIMONIALS
            </motion.h2>

            {/* Smooth Transition Testimonials */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              >
                {rotatingTestimonials.map((t, idx) => (
                  <TestimonialCard key={idx} t={t} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Events Section */}
        <EventsSection />
      </div>
    </section>
  );
}
