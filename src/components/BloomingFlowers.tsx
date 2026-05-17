import { motion } from "motion/react";
import { playSparkle } from "@/src/lib/soundUtils";

export const BloomingFlowers = ({ onComplete }: { onComplete: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-[400px]"
    >
      <div className="relative w-48 h-48">
        {/* Flower Center */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute inset-0 m-auto w-12 h-12 bg-yellow-400 rounded-full z-10 shadow-lg"
        />
        
        {/* Petals */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0, rotate: i * 45 }}
            animate={{ scale: 1.2, rotate: i * 45 }}
            transition={{ 
              duration: 1.5, 
              delay: 0.8 + (i * 0.1),
              type: "spring",
              stiffness: 100
            }}
            style={{
              originY: 1,
              transformOrigin: "center 100%",
            }}
            className="absolute top-0 left-1/2 -ml-6 w-12 h-20 bg-pink-400 rounded-full opacity-80"
          />
        ))}

        {/* Stem/Leaves */}
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: "100px" }}
          transition={{ duration: 1 }}
          className="absolute top-48 left-1/2 -ml-1 w-2 bg-green-500 rounded-b-full"
        />
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        onAnimationComplete={() => {
          playSparkle();
          onComplete();
        }}
        className="mt-12 text-center"
      >
        <h2 className="text-4xl font-romantic text-primary font-bold text-glow">Bringing something special for you...</h2>
      </motion.div>
    </motion.div>
  );
};
