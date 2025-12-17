import React from "react";

interface HouseEmojiProps {
  size?: number;
  color?: string;
  className?: string;
}

const HouseEmoji: React.FC<HouseEmojiProps> = ({
  size = 28,
  color = "#004AAD",
  className = "",
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 512 512"
    fill="none"
    stroke={color}
    strokeWidth="12"
    strokeLinecap="round"
    strokeLinejoin="round"
    width={size}
    height={size}
    className={`inline-block align-middle ${className}`}
  >
    {/* Exact geometric recreation of your line drawing */}
    <path d="M128 480V200L256 80L384 200V480H192V320H128Z" />
    <path d="M256 80L176 176" />
    <rect x="216" y="360" width="80" height="120" />
  </svg>
);

export default HouseEmoji;
