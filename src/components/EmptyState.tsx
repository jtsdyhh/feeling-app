export default function EmptyState() {
  return (
    <div className="card flex flex-col items-center py-14">
      <div className="w-20 h-20 rounded-full bg-[rgba(255,255,255,0.2)] backdrop-blur-sm border border-[rgba(255,255,255,0.25)] flex items-center justify-center mb-4">
        <span className="text-4xl opacity-60">📝</span>
      </div>
      <p className="text-sm font-semibold text-[var(--color-text)] mb-1">
        还没有记录哦～
      </p>
      <p className="text-xs text-[var(--color-text-soft)]">
        开始记录你的第一天吧！🌸
      </p>
    </div>
  );
}
