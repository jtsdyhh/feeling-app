export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
}

export type Mood = 'great' | 'good' | 'okay' | 'bad' | 'terrible';

export interface DailyRecord {
  date: string;
  mood: Mood | null;
  exercises: Exercise[];
}

export interface AppData {
  records: DailyRecord[];
}

export const MOOD_OPTIONS: { key: Mood; emoji: string; label: string }[] = [
  { key: 'great', emoji: '😆', label: '超棒' },
  { key: 'good', emoji: '😊', label: '开心' },
  { key: 'okay', emoji: '😐', label: '一般' },
  { key: 'bad', emoji: '😞', label: '不太好' },
  { key: 'terrible', emoji: '😭', label: '糟糕' },
];

export const MOOD_MAP: Record<Mood, { emoji: string; label: string }> = {
  great: { emoji: '😆', label: '超棒' },
  good: { emoji: '😊', label: '开心' },
  okay: { emoji: '😐', label: '一般' },
  bad: { emoji: '😞', label: '不太好' },
  terrible: { emoji: '😭', label: '糟糕' },
};
