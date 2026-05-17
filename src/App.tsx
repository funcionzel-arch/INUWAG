import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import { HeartBackground } from "./components/HeartBackground";
import { BloomingFlowers } from "./components/BloomingFlowers";
import { ProposalView } from "./components/ProposalView";
import { RomanticSurprise } from "./components/RomanticSurprise";

enum AppState {
  BLOOMING,
  PROPOSAL,
  ACCEPTED,
}

export default function App() {
  const [state, setState] = useState<AppState>(AppState.BLOOMING);

  const handleAccept = () => {
    // Trigger Pink/Heart Confetti
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }, colors: ['#ffc0cb', '#ff69b4', '#ff1493'] });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }, colors: ['#ffc0cb', '#ff69b4', '#ff1493'] });
    }, 250);

    setState(AppState.ACCEPTED);
  };

  return (
    <div className="relative min-h-screen selection:bg-pink-100">
      <HeartBackground />
      
      <main className="relative z-10 w-full min-h-screen">
        <AnimatePresence mode="wait">
          {state === AppState.BLOOMING && (
            <motion.div
              key="blooming"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 1 }}
              className="flex items-center justify-center min-h-screen"
            >
              <BloomingFlowers onComplete={() => setState(AppState.PROPOSAL)} />
            </motion.div>
          )}

          {state === AppState.PROPOSAL && (
            <motion.div
              key="proposal"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8 }}
              className="flex items-center justify-center min-h-screen"
            >
              <ProposalView onAccept={handleAccept} />
            </motion.div>
          )}

          {state === AppState.ACCEPTED && (
            <motion.div
              key="accepted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="min-h-screen"
            >
              <RomanticSurprise onRestart={() => setState(AppState.PROPOSAL)} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      
      {/* Background Decor */}
      <div className="fixed bottom-0 left-0 w-full h-32 bg-gradient-to-t from-rose-100/20 to-transparent pointer-events-none" />
    </div>
  );
}
