import type { DailyRecord } from '../types';
import MoodPicker from '../components/MoodPicker';
import ExerciseLogger from '../components/ExerciseLogger';
import ExerciseList from '../components/ExerciseList';
import EncouragementBanner from '../components/EncouragementBanner';
import TodaySummary from '../components/TodaySummary';

interface TodayPageProps {
  record: DailyRecord;
  onMoodSelect: (mood: import('../types').Mood) => void;
  onAddExercise: (name: string, sets: number, reps: number) => void;
  onRemoveExercise: (id: string) => void;
}

export default function TodayPage({
  record,
  onMoodSelect,
  onAddExercise,
  onRemoveExercise,
}: TodayPageProps) {
  const hasExercised = record.exercises.length > 0;
  const totalSets = record.exercises.reduce((s, e) => s + e.sets, 0);

  return (
    <div>
      <MoodPicker currentMood={record.mood} onSelect={onMoodSelect} />
      <EncouragementBanner mood={record.mood} hasExercised={hasExercised} />
      <ExerciseLogger onAdd={onAddExercise} />
      <ExerciseList exercises={record.exercises} onRemove={onRemoveExercise} />
      <TodaySummary
        mood={record.mood}
        exerciseCount={record.exercises.length}
        totalSets={totalSets}
      />
    </div>
  );
}
