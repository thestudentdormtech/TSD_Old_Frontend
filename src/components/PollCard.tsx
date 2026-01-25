import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";
import Textfit from "@namhong2001/react-textfit";

// const base = 'https://tsd-back-final.onrender.com';
const base = 'https://tsd-backend-wxzv.onrender.com';

interface Poll {
  id: string;
  date: string;
  question: string;
  options: string[];
  votes: number[];
  totalVotes: number;
}

const optionColors = [
  "bg-[#fcd34d] hover:bg-[#fbbf24] text-black",
  "bg-[#60a5fa] hover:bg-[#3b82f6] text-white",
  "bg-[#34d399] hover:bg-[#10b981] text-white",
  "bg-[#f87171] hover:bg-[#ef4444] text-white",
];

export default function PollsCard({ className }: { className?: string }) {
  const [poll, setPoll] = useState<Poll | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { width, height } = useWindowSize();

  const fetchPoll = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const res = await fetch(`${base}/api/poll/today`);

      if (!res.ok) {
        throw new Error(`Failed to fetch poll: ${res.status} ${res.statusText}`);
      }

      const data = await res.json();

      if (!data || !data.options) {
        throw new Error("No poll available for today");
      }

      const normalizedVotes = data.votes.map((v: any) => Number(v) || 0);
      const totalVotes = Number(data.totalVotes || 0);

      setPoll({
        id: data.id,
        date: data.date,
        question: data.question,
        options: data.options,
        votes: normalizedVotes,
        totalVotes,
      });

      const saved = localStorage.getItem(`poll-selection-${data.date}`);
      if (saved) {
        setSelected(saved);
        setHasVoted(true);
      }

      setIsLoading(false);
    } catch (err) {
      console.error("Error fetching poll:", err);
      setError(err instanceof Error ? err.message : "Failed to load poll");
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPoll();
  }, []);

  const handleSelect = async (option: string, index: number) => {
    if (!poll || hasVoted) return;

    try {
      await fetch(`${base}/api/poll/vote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pollId: poll.id, optionIndex: index }),
      });

      // fetch updated poll after vote
      await fetchPoll();

      setSelected(option);
      setHasVoted(true);
      localStorage.setItem(`poll-selection-${poll.date}`, option);

      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    } catch (err) {
      console.error("Error while voting:", err);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-6">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#02066f] mx-auto mb-2"></div>
          <p className="text-[#02066f]">Loading poll...</p>
        </div>
      </div>
    );
  }

  if (error || !poll) {
    return (
      <div className="flex items-center justify-center p-6">
        <div className="text-center">
          <p className="text-[#02066f] font-semibold mb-2">📊 Student Poll</p>
          <p className="text-red-600 mb-3">{error || "No poll available"}</p>
          <button
            onClick={fetchPoll}
            className="px-4 py-2 bg-[#02066f] text-white rounded-md hover:bg-[#030a8f] transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={{ y: -6, rotate: -1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className={`p-4 sm:p-6 text-[#02066f] flex flex-col items-center justify-center max-w-md mx-auto ${className}`}
      style={{ width: "100%", maxWidth: "650px", minHeight: "250px" }}
    >
      {showConfetti && (
        <Confetti width={width} height={height} recycle={false} numberOfPieces={300} />
      )}

      {!hasVoted ? (
        <>
          <h3 className="text-2xl text-center font-semibold mb-2">🗳️ Student Poll</h3>
          <Textfit
            mode="multi"
            min={16}
            max={22}
            className="mb-4 text-center text-base sm:text-base font-semibold whitespace-normal break-words"
          >
            {poll.question}
          </Textfit>
        </>
      ) : (
        <h3 className="text-2xl text-center font-semibold mb-2">📊 Poll Results</h3>
      )}

      <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2 justify-items-center">
        {poll.options.map((option, i) => {
          const votes = poll.votes[i] || 0;
          const percentage = poll.totalVotes
            ? Math.round((votes / poll.totalVotes) * 100)
            : 0;

          return (
            <motion.button
              key={option}
              onClick={() => handleSelect(option, i)}
              className={`relative px-4 py-2 rounded-md text-sm sm:text-base font-medium w-full transition-all ${optionColors[i % optionColors.length]
                } flex items-center justify-center`}
              whileHover={{ scale: hasVoted ? 1 : 1.05 }}
              whileTap={{ scale: hasVoted ? 1 : 0.95 }}
              disabled={hasVoted}
            >
              {!hasVoted ? (
                option
              ) : (
                <div className="w-full flex flex-col items-center justify-center box-border px-3 py-2">
                  <div className="text-sm font-bold truncate w-20 text-center h-4">{option}</div>
                  <div className="relative mt-1 w-full p-0.5 bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div
                      className="bg-white h-3"
                      style={{ width: `${percentage}%` }}
                    ></div>
                    <div className="absolute inset-0 flex items-center justify-center text-xs text-black">
                      {percentage}%
                    </div>
                  </div>
                </div>
              )}
            </motion.button>
          );
        })}
      </div>

      {hasVoted && selected && (
        <p className="text-base font-semibold text-center text-[#02066f] mt-3">
          ✅ Thanks for voting! <br />
          You chose: <span className="font-bold">{selected}</span>
        </p>
      )}
    </motion.div>
  );
}
