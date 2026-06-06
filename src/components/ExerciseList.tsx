import { Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Exercise } from '../types';

interface ExerciseListProps {
  exercises: Exercise[];
  onRemove: (id: string) => void;
}

export default function ExerciseList({ exercises, onRemove }: ExerciseListProps) {
  if (exercises.length === 0) {
    return (
      <div className="card mb-4 flex flex-col items-center py-8">
        <span className="text-4xl opacity-40 mb-2 animate-float">💪</span>
        <p className="text-xs text-[var(--color-text-soft)]">
          还没有运动记录，点上面的 + 添加吧～
        </p>
      </div>
    );
  }

  const totalSets = exercises.reduce((sum, e) => sum + e.sets, 0);

  return (
    <div className="card mb-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-medium text-[var(--color-text-soft)]">
          📋 运动列表
        </h2>
        <span className="text-xs bg-[rgba(244,114,182,0.15)] backdrop-blur-sm border border-[rgba(244,114,182,0.2)] text-[var(--color-text)] px-3 py-1 rounded-full font-semibold">
          {exercises.length}项 · {totalSets}组
        </span>
      </div>
      <ul className="space-y-2">
        <AnimatePresence>
          {exercises.map((ex, i) => (
            <motion.li
              key={ex.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20, height: 0 }}
              transition={{ duration: 0.2, delay: i * 0.05 }}
              className="flex items-center justify-between bg-[rgba(255,255,255,0.15)] backdrop-blur-sm rounded-xl px-4 py-3 group border border-[rgba(255,255,255,0.15)]"
            >
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-[rgba(244,114,182,0.2)] backdrop-blur-sm border border-[rgba(244,114,182,0.25)] text-[var(--color-text)] text-xs flex items-center justify-center font-semibold">
                  {i + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold text-[var(--color-text)]">
                    {ex.name}
                  </p>
                  <p className="text-xs text-[var(--color-text-soft)]">
                    {ex.sets} 组 × {ex.reps} 次
                  </p>
                </div>
              </div>
              <button
                onClick={() => onRemove(ex.id)}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-lg hover:bg-[rgba(244,160,160,0.2)] text-[var(--color-text-soft)] hover:text-[var(--color-danger)] cursor-pointer"
              >
                <Trash2 size={14} />
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
