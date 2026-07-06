import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Terminal } from "lucide-react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState("Initializing Matiur App Studio...");

  useEffect(() => {
    const texts = [
      "Bootstrapping dark twilight interface...",
      "Injecting Gemini AI cognitive services...",
      "Loading Android native Kotlin templates...",
      "Optimizing Play Store ASO keywords...",
      "Rendering glassmorphism layout nodes...",
      "Connecting secure Firebase database layers...",
      "Welcome to Md Matiur Rahman's Portfolio!"
    ];

    let currentTextIdx = 0;
    const textInterval = setInterval(() => {
      if (currentTextIdx < texts.length - 1) {
        currentTextIdx++;
        setLoadingText(texts[currentTextIdx]);
      }
    }, 400);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          clearInterval(textInterval);
          setTimeout(() => {
            onComplete();
          }, 300);
          return 100;
        }
        return prev + 1.5;
      });
    }, 30);

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        id="loading-container"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-white select-none"
      >
        {/* Background glow effects */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative flex flex-col items-center text-center z-10 max-w-md px-6">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center bg-gradient-to-tr from-blue-600 to-cyan-500 p-4 rounded-3xl shadow-xl shadow-blue-500/20 mb-8"
          >
            <Sparkles id="loader-sparkle-icon" className="w-12 h-12 text-white animate-pulse" />
          </motion.div>

          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-2xl sm:text-3xl font-bold font-sans tracking-tight text-white mb-2"
          >
            Matiur App Studio
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.4 }}
            className="text-xs sm:text-sm font-mono tracking-wider text-cyan-400 mb-8"
          >
            BY MD MATIUR RAHMAN
          </motion.p>

          <div className="w-64 sm:w-80 h-1 bg-slate-900 rounded-full overflow-hidden mb-4">
            <motion.div
              id="loading-progress-bar"
              className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-400 font-mono min-h-[24px]">
            <Terminal className="w-4 h-4 text-cyan-500 animate-pulse flex-shrink-0" />
            <span id="loading-status-text" className="truncate">{loadingText}</span>
          </div>

          <span id="loading-percentage-text" className="text-xs font-mono text-slate-500 mt-2 block">
            {Math.floor(progress)}% loaded
          </span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
