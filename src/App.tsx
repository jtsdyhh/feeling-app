import { useState } from 'react';
import Header from './components/Header';
import TodayPage from './pages/TodayPage';
import HistoryPage from './pages/HistoryPage';
import { useDailyRecords } from './hooks/useDailyRecords';

export default function App() {
  const [tab, setTab] = useState<'today' | 'history'>('today');
  const { todayRecord, allRecords, setMood, addExercise, removeExercise } =
    useDailyRecords();

  return (
    <>
      {/* Decorative background blobs */}
      <div className="bg-blob bg-blob-1 animate-blob" />
      <div className="bg-blob bg-blob-2 animate-blob" style={{ animationDelay: '-7s' }} />
      <div className="bg-blob bg-blob-3 animate-blob" style={{ animationDelay: '-14s' }} />
      <div className="bg-blob bg-blob-4 animate-blob" style={{ animationDelay: '-3s' }} />

      <div className="pb-8">
        <Header tab={tab} onTabChange={setTab} />
        {tab === 'today' ? (
          <TodayPage
            record={todayRecord}
            onMoodSelect={setMood}
            onAddExercise={addExercise}
            onRemoveExercise={removeExercise}
          />
        ) : (
          <HistoryPage records={allRecords} />
        )}
      </div>
    </>
  );
}
