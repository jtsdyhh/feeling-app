import { useState } from 'react';
import { motion } from 'framer-motion';
import type { Mood } from '../types';
import { MOOD_OPTIONS } from '../types';

interface MoodPickerProps {
  currentMood: Mood | null;
  onSelect: (mood: Mood) => void;
}

export default function MoodPicker({ currentMood, onSelect }: MoodPickerProps) {
  const [popping, setPopping] = useState<Mood | null>(null);

  const handleSelect = (mood: Mood) => {
    setPopping(mood);
    onSelect(mood);
    setTimeout(() => setPopping(null), 400);
  };

  return (
    <div className="card mb-4">
      <h2 className="text-sm font-medium text-[var(--color-text-soft)] mb-4 text-center">
        今天心情怎么样？
      </h2>
      <div className="flex justify-between items-center px-1">
        {MOOD_OPTIONS.map((opt) => (
          <motion.button
            key={opt.key}
            onClick={() => handleSelect(opt.key)}
            whileTap={{ scale: 0.9 }}
            className={`flex flex-col items-center gap-2 p-3 rounded-2xl transition-all cursor-pointer ${
              currentMood === opt.key
                ? 'bg-[rgba(255,255,255,0.32)] backdrop-blur-md border border-[rgba(255,255,255,0.45)] shadow-md scale-110'
                : 'border border-transparent hover:bg-[rgba(255,255,255,0.12)]'
            }`}
          >
            <span
              className={`text-3xl select-none transition-transform ${
                popping === opt.key ? 'animate-mood-pop' : ''
              }`}
            >
              {opt.emoji}
            </span>
            <span
              className={`text-xs ${
                currentMood === opt.key
                  ? 'text-[var(--color-text)] font-semibold'
                  : 'text-[var(--color-text-soft)]'
              }`}
            >
              {opt.label}
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
