import HistoryView from '../components/HistoryView';
import type { DailyRecord } from '../types';

interface HistoryPageProps {
  records: DailyRecord[];
}

export default function HistoryPage({ records }: HistoryPageProps) {
  return (
    <div>
      <h2 className="text-sm font-medium text-[var(--color-text-soft)] mb-3 px-1">
        📅 历史记录
      </h2>
      <HistoryView records={records} />
    </div>
  );
}
