import { motion } from "framer-motion";
import React, { useEffect, useState } from "react";
import { quotes, Quote } from "../data/quotesData";
import Textfit from "@namhong2001/react-textfit";
const QuoteOfTheDay = () => {
  const [quote, setQuote] = useState<Quote | null>(null);

  useEffect(() => {
    const now = new Date();
    const today = now.toISOString().slice(5, 10); // format "MM-DD"
    const todayQuote = quotes.find((q) => q.date === today);

    setQuote(todayQuote || null);
  }, []);

  if (!quote) {
    return (
      <p className="text-center text-gray-700">
        No quote assigned for today.
      </p>
    );
  }

  return (
    <motion.div
  initial={{ opacity: 0, scale: 0.9, y: 20 }}
  whileInView={{ opacity: 1, scale: 1, y: 0 }}
  whileHover={{ y: -6, rotate: -1 }}
  transition={{ duration: 0.5 }}
  viewport={{ once: true }}
  className="funzone-card text-[#02066F] w-full max-w-[650px] h-auto min-h-[250px] flex flex-col justify-center text-center p-5 overflow-hidden mx-auto"
>
  <h3 className="text-2xl font-semibold mb-3">💡 Quote of the Day</h3>

  <Textfit
    mode="multi"
    min={16}   // smaller min font for mobile
    max={22}   // smaller max font for mobile
    className="mt-2 font-semibold italic whitespace-normal break-words w-full"
  >
     “{quote.content}”
  </Textfit>

  <p className="mt-3 text-base font-semibold">— {quote.author || "Unknown"}</p>
</motion.div>

  );
};

export default QuoteOfTheDay;
