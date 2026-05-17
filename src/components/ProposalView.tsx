import { motion, AnimatePresence } from "motion/react";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Heart, Sparkles } from "lucide-react";

import { playWhoosh, playTriumph } from "@/src/lib/soundUtils";

export const ProposalView = ({ onAccept }: { onAccept: () => void }) => {
  const [noButtonScale, setNoButtonScale] = useState(1);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [yesButtonScale, setYesButtonScale] = useState(1);
  const [attempts, setAttempts] = useState(0);
  
  const handleNoHover = () => {
    playWhoosh();
    setAttempts(prev => prev + 1);
    setNoButtonScale(prev => Math.max(0.1, prev - 0.15));
    setYesButtonScale(prev => Math.min(3, prev + 0.2));
    
    // Move to random position
    const randomX = (Math.random() - 0.5) * 300;
    const randomY = (Math.random() - 0.5) * 300;
    setNoButtonPos({ x: randomX, y: randomY });
  };

  const handleYesClick = () => {
    playTriumph();
    onAccept();
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-12 py-12 px-4 max-w-4xl mx-auto min-h-[80vh]">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", duration: 1 }}
        className="glass p-10 md:p-16 rounded-[40px] shadow-2xl shadow-rose-200/50 flex flex-col items-center text-center space-y-8"
      >
        {/* Flower Bouquet Illustration (SVG from design theme) */}
        <div className="mb-4 relative">
          <svg width="140" height="140" viewBox="0 0 120 120" fill="none">
            <path d="M60 40C60 40 40 10 20 30C0 50 40 70 60 40Z" fill="#fb7185" />
            <path d="M60 40C60 40 80 10 100 30C120 50 80 70 60 40Z" fill="#f43f5e" />
            <path d="M60 40C60 40 60 0 80 10C100 20 80 60 60 40Z" fill="#fda4af" />
            <path d="M60 40C60 40 60 0 40 10C20 20 40 60 60 40Z" fill="#e11d48" />
            <rect x="55" y="60" width="10" height="60" rx="5" fill="#4ade80" />
            <path d="M50 80C50 80 30 70 35 90C40 110 50 80 50 80Z" fill="#22c55e" />
            <circle cx="60" cy="45" r="8" fill="#fbbf24" />
          </svg>
          <motion.div 
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -top-2 -right-4 bg-rose-500 text-white text-[10px] px-3 py-1 rounded-full shadow-lg"
          >
            Bloom! 🌸
          </motion.div>
        </div>

        <h1 className="text-5xl md:text-7xl font-serif text-rose-900 leading-tight">
          Can you be my <span className="font-romantic text-rose-500 text-6xl md:text-8xl block mt-2">Girlfriend? 💖</span>
        </h1>
        
        <p className="text-rose-400 text-lg md:text-xl italic font-serif">
          The world is much brighter when you're by my side.
        </p>

        <div className="relative flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16 pt-8 w-full max-w-md">
          {/* YES Button */}
          <motion.div
            animate={{ 
              scale: yesButtonScale,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="w-full md:w-auto"
          >
            <Button
              size="lg"
              onClick={handleYesClick}
              className="w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white px-12 py-8 text-2xl font-bold rounded-2xl shadow-xl shadow-rose-300 transform transition-transform hover:scale-105 active:scale-95"
            >
              YES 💖
            </Button>
          </motion.div>

          {/* NO Button */}
          <AnimatePresence>
            {noButtonScale > 0.15 && (
              <motion.div
                style={{ x: noButtonPos.x, y: noButtonPos.y }}
                animate={{ scale: noButtonScale }}
                transition={{ type: "spring", stiffness: 200, damping: 10 }}
                onMouseEnter={handleNoHover}
                onClick={handleNoHover}
                className="z-50 w-full md:w-auto"
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full border-2 border-rose-200 text-rose-300 hover:bg-transparent px-12 py-8 text-2xl font-bold rounded-2xl opacity-60"
                >
                  NO 😢
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.div
          animate={{ opacity: attempts > 0 ? 1 : 0 }}
          className="text-rose-400 font-romantic text-2xl pt-4"
        >
          {attempts === 1 && "Oops! Are you sure? 🙊"}
          {attempts === 2 && "Try again... if you can! 🏃‍♀️"}
          {attempts === 3 && "Wait, the YES button looks nicer right? ✨"}
          {attempts >= 4 && "Resistance is cute, but YES is destiny! 💕"}
        </motion.div>
      </motion.div>
    </div>
  );
};
