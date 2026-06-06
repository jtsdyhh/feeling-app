import { useState } from 'react';
import { Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ExerciseLoggerProps {
  onAdd: (name: string, sets: number, reps: number) => void;
}

export default function ExerciseLogger({ onAdd }: ExerciseLoggerProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [sets, setSets] = useState(3);
  const [reps, setReps] = useState(10);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd(name.trim(), sets, reps);
    setName('');
    setSets(3);
    setReps(10);
    setOpen(false);
  };

  return (
    <div className="card mb-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium text-[var(--color-text-soft)]">
          💪 今日运动
        </h2>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setOpen(!open)}
          className="w-9 h-9 rounded-full bg-[rgba(244,114,182,0.25)] backdrop-blur-md border border-[rgba(255,255,255,0.35)] text-[var(--color-text)] flex items-center justify-center cursor-pointer shadow-md hover:bg-[rgba(244,114,182,0.35)] transition-colors"
        >
          <motion.div
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <Plus size={18} />
          </motion.div>
        </motion.button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.form
            initial={{ height: 0, opacity: 0, marginTop: 0 }}
            animate={{ height: 'auto', opacity: 1, marginTop: 12 }}
            exit={{ height: 0, opacity: 0, marginTop: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
            onSubmit={handleSubmit}
          >
            <div className="space-y-3 pt-1">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="运动名称，如：深蹲"
                className="input-glass w-full px-4 py-2.5 text-sm"
                autoFocus
              />
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="text-xs text-[var(--color-text-soft)] mb-1.5 block">
                    组数
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSets(Math.max(1, sets - 1))}
                      className="w-8 h-8 rounded-lg bg-[rgba(255,255,255,0.15)] backdrop-blur-sm border border-[rgba(255,255,255,0.2)] text-[var(--color-text)] font-medium cursor-pointer hover:bg-[rgba(255,255,255,0.25)] transition-all"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-semibold text-sm">{sets}</span>
                    <button
                      type="button"
                      onClick={() => setSets(sets + 1)}
                      className="w-8 h-8 rounded-lg bg-[rgba(255,255,255,0.15)] backdrop-blur-sm border border-[rgba(255,255,255,0.2)] text-[var(--color-text)] font-medium cursor-pointer hover:bg-[rgba(255,255,255,0.25)] transition-all"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="flex-1">
                  <label className="text-xs text-[var(--color-text-soft)] mb-1.5 block">
                    次数/组
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setReps(Math.max(1, reps - 1))}
                      className="w-8 h-8 rounded-lg bg-[rgba(255,255,255,0.15)] backdrop-blur-sm border border-[rgba(255,255,255,0.2)] text-[var(--color-text)] font-medium cursor-pointer hover:bg-[rgba(255,255,255,0.25)] transition-all"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-semibold text-sm">{reps}</span>
                    <button
                      type="button"
                      onClick={() => setReps(reps + 1)}
                      className="w-8 h-8 rounded-lg bg-[rgba(255,255,255,0.15)] backdrop-blur-sm border border-[rgba(255,255,255,0.2)] text-[var(--color-text)] font-medium cursor-pointer hover:bg-[rgba(255,255,255,0.25)] transition-all"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[rgba(244,114,182,0.25)] backdrop-blur-md border border-[rgba(244,114,182,0.3)] text-[#831843] text-sm font-semibold cursor-pointer hover:bg-[rgba(244,114,182,0.38)] transition-all shadow-sm"
              >
                ✨ 添加运动
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
