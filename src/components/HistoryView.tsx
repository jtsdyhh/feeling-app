import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import type { DailyRecord } from '../types';
import { MOOD_MAP } from '../types';
import EmptyState from './EmptyState';

interface HistoryViewProps {
  records: DailyRecord[];
}

export default function HistoryView({ records }: HistoryViewProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  if (records.length === 0) {
    return <EmptyState />;
  }

  const toggleExpand = (date: string) => {
    setExpanded((prev) => (prev === date ? null : date));
  };

  return (
    <div className="space-y-3">
      {records.map((record) => {
        const isOpen = expanded === record.date;
        const moodInfo = record.mood ? MOOD_MAP[record.mood] : null;
        const dateObj = new Date(record.date);
        const totalSets = record.exercises.reduce((s, e) => s + e.sets, 0);

        return (
          <motion.div
            key={record.date}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="card cursor-pointer"
            onClick={() => toggleExpand(record.date)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{moodInfo?.emoji ?? '📝'}</span>
                <div>
                  <p className="text-sm font-semibold text-[var(--color-text)]">
                    {format(dateObj, 'M月d日 EEEE', { locale: zhCN })}
                  </p>
                  <p className="text-xs text-[var(--color-text-soft)] mt-0.5">
                    {moodInfo ? `心情${moodInfo.label}` : '未记录心情'}
                    {record.exercises.length > 0 &&
                      ` · ${record.exercises.length}项运动 · ${totalSets}组`}
                    {record.exercises.length === 0 && ' · 没有运动'}
                  </p>
                </div>
              </div>
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown size={16} className="text-[var(--color-text-soft)]" />
              </motion.div>
            </div>

            <AnimatePresence>
              {isOpen && record.exercises.length > 0 && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 pt-3 border-t border-[rgba(255,255,255,0.18)] space-y-1.5">
                    {record.exercises.map((ex, i) => (
                      <div
                        key={ex.id}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-[var(--color-text)]">
                          <span className="text-[var(--color-accent)] font-semibold mr-1.5">
                            {i + 1}.
                          </span>
                          {ex.name}
                        </span>
                        <span className="text-xs text-[var(--color-text-soft)]">
                          {ex.sets}组 × {ex.reps}次
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {isOpen && record.exercises.length === 0 && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 pt-3 border-t border-[rgba(255,255,255,0.18)]">
                    <p className="text-xs text-[var(--color-text-soft)] text-center">
                      这天没有运动记录 🛌
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
