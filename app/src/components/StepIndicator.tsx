export default function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center gap-1 text-sm mb-1" style={{ color: "#7A7A7A" }}>
      <span>🐚</span>
      <span>
        STEP {current} OF {total}
      </span>
    </div>
  );
}
