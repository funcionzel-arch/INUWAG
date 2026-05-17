import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { Heart, Sparkles, Moon, Star, RefreshCw } from "lucide-react";

import { playSparkle, playPop } from "@/src/lib/soundUtils";

const scenes = [
  { id: 'garden', title: "You just made someone very happy 💖" },
  { id: 'hearts', title: "Thank you for saying yes ✨" },
  { id: 'sky', title: "This is the beginning of something beautiful 💫" },
  { id: 'final', title: "You made me the happiest person 💖🌸" }
];

export const RomanticSurprise = ({ onRestart }: { onRestart: () => void }) => {
  const [currentScene, setCurrentScene] = useState(0);

  useEffect(() => {
    if (currentScene < scenes.length - 1) {
      const timer = setTimeout(() => {
        playSparkle();
        setCurrentScene(prev => prev + 1);
      }, 5000); // 5 seconds per scene
      return () => clearTimeout(timer);
    } else if (currentScene === scenes.length - 1) {
      playPop();
    }
  }, [currentScene]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={scenes[currentScene].id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="relative w-full h-full flex flex-col items-center justify-center p-4 text-center"
        >
          {/* Layered Animations Based on Scene */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {scenes[currentScene].id === 'garden' && <BloomingGarden />}
            {scenes[currentScene].id === 'hearts' && <AnimatedHearts />}
            {scenes[currentScene].id === 'sky' && <RomanticSky />}
            {scenes[currentScene].id === 'final' && <FinalCelebration />}
          </div>

          {/* Scene Text */}
          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="relative z-10 text-4xl md:text-7xl font-serif text-rose-900 italic max-w-4xl leading-tight text-glow"
          >
            {scenes[currentScene].id === 'hearts' ? (
              <Typewriter text={scenes[currentScene].title} />
            ) : (
              scenes[currentScene].title
            )}
          </motion.h2>

          {currentScene === scenes.length - 1 && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 3, type: "spring" }}
              className="mt-12"
            >
              <button
                onClick={onRestart}
                className="flex items-center gap-2 px-6 py-3 bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 rounded-full transition-colors border border-rose-200"
              >
                <RefreshCw size={20} />
                Replay Magic
              </button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

const Typewriter = ({ text }: { text: string }) => {
  return (
    <span>
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 + i * 0.05 }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
};

const BloomingGarden = () => {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {/* Blooming Flowers Background */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1.2, 1], opacity: [0, 0.6, 0.4] }}
          transition={{ 
            duration: 2, 
            delay: Math.random() * 3,
            repeat: Infinity,
            repeatDelay: Math.random() * 4
          }}
          className="absolute"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            color:  ['#fda4af', '#f43f5e', '#fb7185'][Math.floor(Math.random() * 3)]
          }}
        >
          <div className="text-3xl">🌸</div>
        </motion.div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-rose-50/20 to-rose-100/30" />
    </div>
  );
};

const AnimatedHearts = () => {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {/* Floating Hearts forming an infinity/heart circle */}
      {[...Array(24)].map((_, i) => {
        const angle = (i / 24) * Math.PI * 2;
        const radius = 200;
        return (
          <motion.div
            key={i}
            initial={{ scale: 0, x: 0, y: 0 }}
            animate={{ 
              scale: 1, 
              x: Math.cos(angle) * radius, 
              y: Math.sin(angle) * radius,
              opacity: [0.2, 0.8, 0.2]
            }}
            transition={{ 
              duration: 3, 
              delay: i * 0.1,
              repeat: Infinity,
              repeatType: "reverse"
            }}
            className="absolute text-rose-400"
          >
            <Heart fill="currentColor" size={24} />
          </motion.div>
        );
      })}
    </div>
  );
};

const RomanticSky = () => {
  return (
    <div className="absolute inset-0 bg-[#0f172a] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#1e293b]/50 to-[#0f172a]" />
      
      {/* Stars */}
      {[...Array(50)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ 
            duration: 2 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 5
          }}
          className="absolute bg-white rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: Math.random() * 3,
            height: Math.random() * 3
          }}
        />
      ))}

      {/* Moon */}
      <motion.div
        initial={{ x: -100, y: 100, opacity: 0 }}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={{ duration: 4, type: "spring" }}
        className="absolute top-20 right-20 text-yellow-100/80"
      >
        <Moon size={120} fill="currentColor" className="blur-[1px]" />
      </motion.div>

      {/* Floating Lanterns/Stars */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: "110vh" }}
          animate={{ y: "-10vh", x: (i % 2 === 0 ? 50 : -50) }}
          transition={{ 
            duration: 15 + Math.random() * 10,
            repeat: Infinity,
            delay: Math.random() * 10
          }}
          className="absolute"
          style={{ left: `${10 + (i * 10)}%` }}
        >
          <Star size={20} fill="#fef08a" className="text-yellow-200 shadow-xl" />
        </motion.div>
      ))}
    </div>
  );
};

const FinalCelebration = () => {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {/* Petals everywhere */}
       {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: -50, x: Math.random() * 100 + "%", rotate: 0 }}
          animate={{ 
            y: "110vh", 
            x: (Math.random() * 100 + (Math.sin(i) * 10)) + "%",
            rotate: 360
          }}
          transition={{ 
            duration: 8 + Math.random() * 10,
            repeat: Infinity,
            delay: Math.random() * 8
          }}
          className="absolute text-rose-300"
        >
          🌸
        </motion.div>
      ))}

      {/* Glowing Heartbeat Center */}
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 0.8, repeat: Infinity }}
        className="text-rose-500 opacity-20"
      >
        <Heart size={400} fill="currentColor" />
      </motion.div>
    </div>
  );
};
