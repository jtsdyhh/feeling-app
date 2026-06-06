import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

interface HeaderProps {
  tab: 'today' | 'history';
  onTabChange: (tab: 'today' | 'history') => void;
}

export default function Header({ tab, onTabChange }: HeaderProps) {
  const today = format(new Date(), 'M月d日 EEEE', { locale: zhCN });

  return (
    <header className="text-center mb-6 pt-6">
      <div className="card inline-block px-5 py-3 mb-4">
        <div className="flex items-center justify-center gap-2">
          <span className="text-2xl animate-float">🌸</span>
          <h1 className="text-2xl font-bold text-[var(--color-text)]">Feeling</h1>
        </div>
      </div>
      <p className="text-sm text-[var(--color-text-soft)] mb-4">{today}</p>
      <nav className="flex gap-2 justify-center">
        <button
          onClick={() => onTabChange('today')}
          className={`px-6 py-2.5 rounded-[var(--radius-btn)] text-sm font-medium transition-all cursor-pointer ${
            tab === 'today'
              ? 'chip-active'
              : 'text-[var(--color-text-soft)] hover:text-[var(--color-text)] hover:bg-[rgba(255,255,255,0.15)]'
          }`}
        >
          ✨ 今日
        </button>
        <button
          onClick={() => onTabChange('history')}
          className={`px-6 py-2.5 rounded-[var(--radius-btn)] text-sm font-medium transition-all cursor-pointer ${
            tab === 'history'
              ? 'chip-active'
              : 'text-[var(--color-text-soft)] hover:text-[var(--color-text)] hover:bg-[rgba(255,255,255,0.15)]'
          }`}
        >
          📋 历史
        </button>
      </nav>
    </header>
  );
}
