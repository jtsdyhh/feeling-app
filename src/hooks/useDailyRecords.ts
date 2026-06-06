import { useState, useCallback, useEffect } from 'react';
import type { AppData, DailyRecord, Mood, Exercise } from '../types';
import { format } from 'date-fns';

const STORAGE_KEY = 'feeling-app-data';

function loadData(): AppData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const data = JSON.parse(raw) as AppData;
      if (data.records && Array.isArray(data.records)) {
        return data;
      }
    }
  } catch {
    // corrupted data, reset
  }
  return { records: [] };
}

function saveData(data: AppData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function useDailyRecords() {
  const [data, setData] = useState<AppData>(loadData);
  const today = format(new Date(), 'yyyy-MM-dd');

  useEffect(() => {
    saveData(data);
  }, [data]);

  const todayRecord: DailyRecord = data.records.find((r) => r.date === today) ?? {
    date: today,
    mood: null,
    exercises: [],
  };

  const setMood = useCallback((mood: Mood) => {
    setData((prev) => {
      const records = [...prev.records];
      const idx = records.findIndex((r) => r.date === today);
      if (idx >= 0) {
        records[idx] = { ...records[idx], mood };
      } else {
        records.push({ date: today, mood, exercises: [] });
      }
      return { records };
    });
  }, [today]);

  const addExercise = useCallback((name: string, sets: number, reps: number) => {
    setData((prev) => {
      const records = [...prev.records];
      const idx = records.findIndex((r) => r.date === today);
      const exercise: Exercise = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        name,
        sets,
        reps,
      };
      if (idx >= 0) {
        records[idx] = {
          ...records[idx],
          exercises: [...records[idx].exercises, exercise],
        };
      } else {
        records.push({ date: today, mood: null, exercises: [exercise] });
      }
      return { records };
    });
  }, [today]);

  const removeExercise = useCallback((exerciseId: string) => {
    setData((prev) => {
      const records = [...prev.records];
      const idx = records.findIndex((r) => r.date === today);
      if (idx >= 0) {
        records[idx] = {
          ...records[idx],
          exercises: records[idx].exercises.filter((e) => e.id !== exerciseId),
        };
      }
      return { records };
    });
  }, [today]);

  const getRecordByDate = useCallback((date: string): DailyRecord | undefined => {
    return data.records.find((r) => r.date === date);
  }, [data.records]);

  const allRecords = data.records
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date));

  return {
    todayRecord,
    allRecords,
    setMood,
    addExercise,
    removeExercise,
    getRecordByDate,
  };
}
