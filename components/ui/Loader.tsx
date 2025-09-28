"use client";
import { useEffect, useState } from "react";
import { TextShimmer } from "../motion-primitives/text-shimmer";

export default function LcaLoader() {
  // Emoji array
  const emojis = ["🌱", "♻️", "🌏", "⚡"];
  const [currentEmoji, setCurrentEmoji] = useState(emojis[0]);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % emojis.length;
      setCurrentEmoji(emojis[i]);
    }, 500); // change every 0.5s

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex w-full flex-col items-center justify-center gap-6 min-h-screen bg-gray-50">
      {/* Spinning circles + changing center emoji */}
      <div className="relative flex h-28 w-28 items-center justify-center">
        {/* Outer circle */}
        <div className="absolute h-28 w-28 rounded-full border-4 border-transparent border-t-blue-400 animate-spin"></div>
        {/* Middle circle */}
        <div className="absolute h-20 w-20 rounded-full border-4 border-transparent border-t-red-400 animate-spin [animation-duration:1.5s]"></div>
        {/* Inner circle */}

        {/* Changing center emoji */}
        <div className="absolute flex items-center justify-center text-4xl">
          {currentEmoji}
        </div>
      </div>
      <TextShimmer className="font-mono text-lg bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400" duration={1}>
        Hold on…!
      </TextShimmer>
    </div>
  );
}
