import { motion } from "motion/react";
import { useEffect, useState } from "react";

export const HeartBackground = () => {
  const [hearts, setHearts] = useState<{ id: number; left: string; size: number; duration: number }[]>([]);

  useEffect(() => {
    const newHearts = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 20 + 10,
      duration: Math.random() * 10 + 10,
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-white animate-gradient" />
      
      {/* Decorative Design Elements from theme */}
      <div className="absolute top-10 left-20 w-32 h-32 bg-rose-200 rounded-full blur-3xl opacity-40" />
      <div className="absolute bottom-20 right-40 w-64 h-64 bg-pink-100 rounded-full blur-3xl opacity-40" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] border-[1px] border-rose-100 rounded-full opacity-30" />

      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: "110vh", opacity: 0, scale: 0 }}
          animate={{ 
            y: "-10vh", 
            opacity: [0, 0.4, 0.4, 0],
            scale: [0, 1, 1, 0.5],
            rotate: [0, 45, -45, 0]
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: Math.random() * 20,
            ease: "linear"
          }}
          className="absolute text-primary"
          style={{ 
            left: heart.left,
            fontSize: heart.size
          }}
        >
          ❤️
        </motion.div>
      ))}
      
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(255,182,193,0.1)_100%)]" />
    </div>
  );
};
