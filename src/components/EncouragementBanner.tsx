import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Mood } from '../types';
import { getEncouragement } from '../utils/encouragement';

interface EncouragementBannerProps {
  mood: Mood | null;
  hasExercised: boolean;
}

export default function EncouragementBanner({ mood, hasExercised }: EncouragementBannerProps) {
  const [text, setText] = useState('');
  const [idx, setIdx] = useState(-1);

  useEffect(() => {
    const result = getEncouragement(mood, hasExercised, idx);
    setText(result.text);
    setIdx(result.idx);
  }, [mood, hasExercised]);

  return (
    <div className="card mb-4 relative overflow-hidden">
      {/* Subtle gradient accent on top */}
      <div
        className="absolute top-0 left-0 right-0 h-[3px] rounded-t-[var(--radius-card)]"
        style={{
          background: 'linear-gradient(90deg, #fbc2eb, #a6c1ee, #fad0c4)',
        }}
      />
      <div className="px-3 py-2 text-center relative">
        <span className="absolute top-0 left-2 text-lg animate-float opacity-70">✨</span>
        <span
          className="absolute bottom-0 right-2 text-base animate-float opacity-70"
          style={{ animationDelay: '1s' }}
        >
          💫
        </span>
        <AnimatePresence mode="wait">
          <motion.p
            key={text}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="text-sm text-[var(--color-text)] leading-relaxed pt-1"
          >
            {text}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
