import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";

// Short branded intro. The site renders underneath, so this never blocks content for long.
const Loader = ({ onDone, duration = 1.4 }) => {
  const progress = useMotionValue(0);
  const rounded = useTransform(progress, (value) => `${Math.round(value)}`.padStart(3, "0"));
  const width = useTransform(progress, (value) => `${value}%`);

  useEffect(() => {
    const controls = animate(progress, 100, {
      duration,
      ease: [0.65, 0, 0.35, 1],
      onComplete: () => onDone?.(),
    });
    return () => controls.stop();
  }, [duration, onDone, progress]);

  return (
    <motion.div
      role="status"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink-950"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.65, 0, 0.35, 1] } }}
    >
      <motion.div
        className="absolute h-[40vmin] w-[40vmin] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.35),transparent_65%)] blur-2xl"
        animate={{ scale: [0.9, 1.1, 0.9] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative overflow-hidden">
        <motion.p
          className="font-display text-4xl font-bold tracking-tight text-white md:text-6xl"
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          Kunal <span className="text-gradient">Pawar</span>
        </motion.p>
      </div>
      <motion.p
        className="eyebrow relative mt-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Initializing experience
      </motion.p>
      <div className="relative mt-8 h-px w-48 overflow-hidden bg-white/10 md:w-64">
        <motion.div className="h-full bg-gradient-to-r from-electric via-violet to-cyan" style={{ width }} />
      </div>
      <motion.span className="relative mt-3 font-mono text-xs text-white/50">{rounded}</motion.span>
    </motion.div>
  );
};

export default Loader;
