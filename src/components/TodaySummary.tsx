import type { Mood } from '../types';
import { MOOD_MAP } from '../types';

interface TodaySummaryProps {
  mood: Mood | null;
  exerciseCount: number;
  totalSets: number;
}

export default function TodaySummary({ mood, exerciseCount, totalSets }: TodaySummaryProps) {
  const moodInfo = mood ? MOOD_MAP[mood] : null;

  return (
    <div className="card mb-4 flex items-center justify-between py-5">
      <div className="flex items-center gap-3">
        <span className="text-4xl">{moodInfo?.emoji ?? '📝'}</span>
        <div>
          <p className="text-sm font-semibold text-[var(--color-text)]">
            {moodInfo
              ? `今天心情${moodInfo.label}`
              : '还没记录心情'}
          </p>
          <p className="text-xs text-[var(--color-text-soft)] mt-0.5">
            {exerciseCount > 0
              ? `完成了 ${exerciseCount} 项运动，共 ${totalSets} 组`
              : '今天还没有运动记录'}
          </p>
        </div>
      </div>
      {exerciseCount > 0 && (
        <span className="text-3xl animate-float">🎯</span>
      )}
    </div>
  );
}
